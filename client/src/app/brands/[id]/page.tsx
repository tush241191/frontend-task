"use client";

import { use, useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import AssetCard from "@/components/assets/AssetCard";
import "@/lib/apiConfig";
import { AssetsService } from "@/lib/api";
import { brandsService } from "@/services/brandsService";
import type { Brand, Asset, AssetStatus } from "@/types";
import { STATUSES, STATUS_CONFIG } from "@/config/status.config";
import Badge from "@/components/ui/Badge";

const BrandDetailPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const router = useRouter();
  const resolvedParams = use(params);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<AssetStatus | "ALL">(
    "ALL"
  );

  const brandName = brand ? brand.name : `Brand ${resolvedParams.id}`;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Brands", href: "/brands" },
    { label: brandName },
  ];

  // Filter assets based on selected status
  const filteredAssets = useMemo(() => {
    if (selectedStatus === "ALL") {
      return assets;
    }
    return assets.filter((asset) => asset.status === selectedStatus);
  }, [assets, selectedStatus]);

  // Get status counts for filter badges
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: assets.length,
    };
    STATUSES.forEach((status) => {
      counts[status] = assets.filter((asset) => asset.status === status).length;
    });
    return counts;
  }, [assets]);

  // Group assets by status
  const groupedAssets = useMemo(() => {
    const groups: Record<string, Asset[]> = {};

    filteredAssets.forEach((asset) => {
      const statusKey = asset.status;
      if (!groups[statusKey]) {
        groups[statusKey] = [];
      }
      groups[statusKey].push(asset);
    });

    return groups;
  }, [filteredAssets]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch brand and assets in parallel
        const [brandData, assetsData] = await Promise.all([
          brandsService.getBrandById(parseInt(resolvedParams.id)),
          AssetsService.getApiAssets(),
        ]);

        setBrand(brandData);
        setAssets(assetsData as Asset[]);
      } catch (err) {
        setError("Failed to fetch data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [resolvedParams.id]);

  return (
    <div className="mx-auto min-h-screen max-w-7xl bg-gray-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
        <Breadcrumb items={breadcrumbItems} />

        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <ChevronLeftIcon
              className="h-5 w-5 flex-shrink-0 cursor-pointer text-gray-400 hover:text-gray-200 sm:h-6 sm:w-6"
              onClick={() => router.push("/brands")}
            />
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl dark:text-white">
                #{brandName}
              </h1>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Badge
              text="IG & TT"
              bgColor="bg-red-950"
              textColor="text-red-300"
            />
            <Badge text="BCA" bgColor="bg-sky-950" textColor="text-sky-300" />
          </div>
        </div>

        {loading && (
          <div className="py-8 text-center text-sm text-gray-600 sm:text-base dark:text-gray-400">
            Loading assets...
          </div>
        )}

        {error && (
          <div className="py-8 text-center text-sm text-red-600 sm:text-base dark:text-red-400">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Status Filter */}
            <div className="-mx-4 mb-6 px-4 sm:mx-0 sm:px-0">
              <div className="overflow-x-auto pb-2 sm:pb-0">
                <div className="inline-flex min-w-full justify-start sm:justify-end">
                  <div className="inline-flex gap-2 rounded-lg bg-gray-800 p-1 sm:gap-3">
                    {/* All filter */}
                    <div
                      className={`flex items-center space-x-1 rounded-md ${selectedStatus === "ALL" ? "bg-gray-500" : "hover:bg-gray-400"}`}
                    >
                      <Button
                        onClick={() => setSelectedStatus("ALL")}
                        variant="unstyled"
                        className="flex-shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium text-white transition-all sm:p-2 sm:text-sm"
                      >
                        {STATUS_CONFIG.ALL.label} {statusCounts.ALL}
                      </Button>
                    </div>

                    {/* Status filters */}
                    {STATUSES.map((status) => (
                      <div
                        key={status}
                        className={`flex items-center space-x-1 rounded-md pl-1.5 sm:pl-2 ${selectedStatus === status ? "bg-gray-500" : "hover:bg-gray-400"}`}
                      >
                        <div
                          className={`h-2 w-2 flex-shrink-0 rounded-sm ${STATUS_CONFIG[status].bgColor}`}
                        ></div>
                        <Button
                          onClick={() => setSelectedStatus(status)}
                          variant="unstyled"
                          className="flex-shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium text-white transition-all sm:p-2 sm:text-sm"
                        >
                          {STATUS_CONFIG[status].label} {statusCounts[status]}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Grouped Assets */}
            {Object.keys(groupedAssets).length === 0 ? (
              <div className="py-8 text-center text-sm text-gray-600 sm:text-base dark:text-gray-400">
                No assets found for the selected filter
              </div>
            ) : (
              <div className="space-y-6 sm:space-y-8">
                {STATUSES.map((status) => {
                  const statusAssets = groupedAssets[status];
                  if (!statusAssets || statusAssets.length === 0) return null;

                  return (
                    <div key={status} className="space-y-3 sm:space-y-4">
                      {/* Status Section Header */}
                      <h2 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-white">
                        {STATUS_CONFIG[status]?.label}
                      </h2>

                      {/* Assets Grid */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {statusAssets.map((asset) => (
                          <AssetCard
                            key={asset.id}
                            asset={asset}
                            brandId={resolvedParams.id}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {!loading && !error && assets.length === 0 && (
          <div className="py-8 text-center text-sm text-gray-600 sm:text-base dark:text-gray-400">
            No assets found
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandDetailPage;
