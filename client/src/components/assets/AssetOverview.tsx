import type { Asset } from "@/types";

const AssetOverview = ({ asset }: { asset: Asset }) => {
  return (
    <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-sm font-bold text-white sm:h-10 sm:w-10 sm:text-base">
          {asset.deliverable.submissionOrigin.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-semibold text-white sm:text-base">Brand</p>
          <p className="text-sm text-gray-400 sm:text-base">{asset.deliverable.submissionOrigin}</p>
        </div>
      </div>

      {/* Brief Name */}
      <div className="space-y-1">
        <p className="text-xs text-gray-400">Brief Name</p>
        <p className="text-sm font-medium text-white sm:text-base">{asset.deliverable.brief.name}</p>
      </div>

      {/* Fee + Deadline */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <div>
          <p className="text-xs text-gray-400">Fee</p>
          <p className="text-sm text-white sm:text-base">{asset.deliverable.fees}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Deadline</p>
          <p className="text-sm text-white sm:text-base">{asset.deliverable.deadline}</p>
        </div>
      </div>

      {/* Deliverable */}
      <div>
        <p className="text-xs text-gray-400">Deliverable Title</p>
        <p className="text-sm text-white sm:text-base">{asset.deliverable.title}</p>
      </div>

      {/* Caption & Sound Instructions */}
      <div className="border-t border-white/10 pt-4">
        <button className="w-full rounded-xl px-2 py-4 text-left transition hover:bg-white/5">
          <p className="text-sm font-medium text-white">
            Caption & Sound Instructions →
          </p>
        </button>
      </div>
    </div>
  );
};

export default AssetOverview;
