"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import { brandsService } from "@/services/brandsService";
import type { Brand } from "@/types";

const BrandsPage = () => {
  const router = useRouter();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Brands" }];

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        const data = await brandsService.getAllBrands();
        setBrands(data);
      } catch (error) {
        console.error("Failed to fetch brands:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  return (
    <div className="mx-auto min-h-screen max-w-7xl bg-gray-50 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Back Button and Header */}
        <div className="mb-8">
          <Button
            onClick={() => router.push("/")}
            variant="link"
            label="Back"
            prefixIcon={<ChevronLeftIcon className="mr-2 h-4 w-4" />}
            className="mb-4 inline-flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Brands
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage and view all your brands
          </p>
        </div>

        {loading && (
          <div className="text-center text-gray-600 dark:text-gray-400">
            Loading brands...
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="rounded-lg bg-white p-6 shadow transition-shadow hover:shadow-lg dark:bg-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div className="text-4xl">{brand.logo}</div>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                    {brand.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  {brand.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {brand.description}
                </p>
                <Button
                  href={`/brands/${brand.id}`}
                  variant="link"
                  label="View Details"
                  suffixIcon={<ArrowRightIcon className="ml-1 h-4 w-4" />}
                  className="mt-4"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandsPage;
