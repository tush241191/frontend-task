import type { Asset } from "@/types";
import Link from "next/link";
import {
  ChatBubbleLeftIcon,
  HashtagIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/16/solid";
import { STATUS_CONFIG } from "@/config/status.config";
import Badge from "@/components/ui/Badge";

interface AssetCardProps {
  asset: Asset;
  brandId: string | number;
}

const AssetCard = ({ asset, brandId }: AssetCardProps) => {
  return (
    <Link href={`/brands/${brandId}/assets/${asset.id}`} className="block">
      <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-black shadow-sm transition-all hover:shadow-xl sm:rounded-2xl cursor-pointer">
      {/* Status Badge */}
      <div className="absolute left-2 top-2 z-20 sm:left-3 sm:top-3">
        <Badge
          text={STATUS_CONFIG[asset.status]?.label || asset.status}
          bgColor={
            STATUS_CONFIG[asset.status]?.bgColorOpacity || "bg-gray-500/30"
          }
          textColor={STATUS_CONFIG[asset.status]?.textColor}
          icon={
            asset.status === "APPROVED" ? (
              <CheckCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            ) : asset.status === "REJECTED" ? (
              <XCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            ) : (
              <ExclamationCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            )
          }
        />
      </div>

      {/* Thumbnail - absolutely positioned and behind overlays */}
      <img
        src={asset.thumbnailUrl}
        alt={asset.caption ?? "Asset thumbnail"}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Bottom overlay (content) */}
      <div className="absolute bottom-2 left-0 right-0 z-20 px-2 sm:bottom-3 sm:px-3">
        <div className="flex w-full flex-col rounded-lg bg-black/70 px-2 py-2 backdrop-blur-sm">
          {/* Creator Info */}
          <div className="mb-2 flex items-center gap-2 sm:mb-3 sm:gap-3">
            {asset.creator.profilePictureUrl ? (
              <img
                src={asset.creator.profilePictureUrl}
                alt={asset.creator.name}
                className="h-8 w-8 flex-shrink-0 rounded-full ring-1 ring-white/30 sm:h-12 sm:w-12"
              />
            ) : (
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-black ring-1 ring-white/30 sm:h-12 sm:w-12">
                <span className="text-sm font-bold text-white sm:text-lg">
                  {asset.creator.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white sm:text-sm">
                {asset.creator.name}
              </p>
            </div>
          </div>

          {/* Caption */}
          <div className="flex items-start space-x-1 sm:items-center">
            <HashtagIcon className="h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4" />
            <p className="mb-0 line-clamp-2 text-[11px] text-white/90 sm:text-sm">
              {asset.deliverable.title}
            </p>
          </div>

          <div className="flex items-center space-x-1">
            <ChatBubbleLeftIcon className="h-3 w-3 flex-shrink-0 sm:h-4 sm:w-4" />
            <p className="mb-0 line-clamp-2 text-[11px] text-white/90 sm:text-sm">
              5
            </p>
          </div>
        </div>
      </div>
      </div>
    </Link>
  );
};

export default AssetCard;
