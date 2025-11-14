import type { Asset } from "@/types";

const AssetOverview = ({ asset }: { asset: Asset }) => {
  return (
    <div className="space-y-6 p-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 font-bold text-white">
          X
        </div>
        <div>
          <p className="font-semibold text-white">Brand</p>
          <p className="text-gray-400">{asset.deliverable.brief.name}</p>
        </div>
      </div>

      {/* Brief Name */}
      <div className="space-y-1">
        <p className="text-xs text-gray-400">Brief Name</p>
        <p className="font-medium text-white">{asset.deliverable.brief.name}</p>
      </div>

      {/* Fee + Deadline */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs text-gray-400">Fee</p>
          <p className="text-white">—</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Deadline</p>
          <p className="text-white">—</p>
        </div>
      </div>

      {/* Deliverable */}
      <div>
        <p className="text-xs text-gray-400">Deliverable Title</p>
        <p className="text-white">{asset.deliverable.title}</p>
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
