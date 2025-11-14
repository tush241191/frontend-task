import { notFound } from "next/navigation";
import type { Asset } from "@/types";
import AssetOverview from "@/components/assets/AssetOverview";
import AssetMessages from "@/components/assets/AssetMessages";
import AssetMediaSection from "@/components/assets/AssetMediaSection";
import { AssetsService } from "@/lib/api";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import BackButton from "@/components/ui/BackButton";

const getAsset = async (assetId: string): Promise<Asset | null> => {
  try {
    const asset = await AssetsService.getApiAssetsAssetId(Number(assetId));
    return asset as Asset;
  } catch (error) {
    console.error("Error fetching asset:", error);
    return null;
  }
};

const AssetDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string; assetId: string }>;
}) => {
  const { id: brandId, assetId } = await params;
  const asset = await getAsset(assetId);

  if (!asset) return notFound();

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0c0c0c] text-white">
      {/* Header */}
      <div className="relative flex h-14 items-center border-b border-white/10 bg-black px-4">
        {/* Back button (left) */}
        <BackButton href={`/brands/${brandId}`} />

        {/* Title centered */}
        <h1 className="absolute left-1/2 -translate-x-1/2 truncate px-12 text-center text-sm font-semibold text-white sm:text-base lg:text-lg">
          {asset.deliverable.brief.name}
        </h1>

        {/* Right placeholder*/}
        <div className="w-6" />
      </div>

      {/* Main Layout */}
      <div className="flex w-full flex-1 flex-col border border-white/10 bg-[#111112] lg:flex-row">
        {/* LEFT SIDE — Media, Sound, Caption */}
        <div className="flex w-full px-4 py-4 sm:px-6 lg:w-[60%]">
          <AssetMediaSection asset={asset} />
        </div>

        {/* RIGHT SIDE — Overview + Messages */}
        <div className="flex w-full flex-col overflow-hidden border-t border-white/10 lg:w-[40%] lg:border-l lg:border-t-0">
          <Tabs defaultValue="overview" className="flex h-full flex-col">
            {/* Top Tabs */}
            <TabsList className="flex items-end space-x-4 rounded-none border-b border-white/10 bg-transparent pt-4 sm:pt-6">
              <TabsTrigger
                value="overview"
                className="!rounded-none data-[state=active]:border-b-2 data-[state=active]:border-green-400 data-[state=active]:text-green-400"
              >
                Overview
              </TabsTrigger>

              <TabsTrigger
                value="messages"
                className="!rounded-none data-[state=active]:border-b-2 data-[state=active]:border-green-400 data-[state=active]:text-green-400"
              >
                Messages
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-y-auto">
              <AssetOverview asset={asset} />
            </TabsContent>

            {/* Messages Tab */}
            <TabsContent value="messages" className="flex-1 overflow-y-auto">
              <AssetMessages assetId={asset.id} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AssetDetailPage;
