"use client";

import type { Asset } from "@/types";

const AssetMediaSection = ({ asset }: { asset: Asset }) => {
  return (
    <div className="flex flex-col space-y-8">
      {/* Video + Thumbnail */}
      <div className="flex items-start gap-6">
        {/* VIDEO */}
        <div className="flex flex-col">
          <video
            src={asset.assetUrl}
            className="aspect-[9/16] w-[260px] rounded-xl bg-black"
            controls
          />
          <p className="mt-2 text-center text-sm text-gray-400">Video</p>
        </div>

        {/* THUMBNAIL */}
        <div className="flex flex-col">
          <img
            src={asset.thumbnailUrl}
            className="aspect-[9/16] w-[260px] rounded-xl object-cover"
          />
          <p className="mt-2 text-center text-sm text-gray-400">Thumbnail</p>
        </div>
      </div>

      {/* Sound Used */}
      <div>
        <p className="text-sm text-gray-400">Sound Used</p>
        <div className="mt-2 flex h-12 items-center rounded-xl bg-[#1b1b1c] px-4 text-gray-300">
          <a
            href={asset.soundUrl}
            target="_blank"
            className="truncate underline-offset-2 hover:underline"
          >
            {asset.soundUrl}
          </a>
        </div>
      </div>

      {/* Creator Caption */}
      <div>
        <p className="text-sm text-gray-400">Creator's Caption</p>
        <textarea
          disabled
          value={asset.caption}
          className="mt-2 min-h-[100px] w-full rounded-xl bg-[#1b1b1c] p-4 text-gray-200"
        />
      </div>
    </div>
  );
};

export default AssetMediaSection;
