import type { AssetStatus } from "@/types";

export const STATUSES: AssetStatus[] = [
  "AWAITING_ASSET",
  "PENDING_ADMIN_REVIEW",
  "PENDING_BRAND_REVIEW",
  "REJECTED",
  "APPROVED",
];

export const STATUS_CONFIG: Record<
  AssetStatus | "ALL",
  {
    label: string;
    bgColor: string;
    bgColorOpacity: string;
    textColor: string;
  }
> = {
  ALL: {
    label: "All",
    bgColor: "bg-white",
    bgColorOpacity: "none",
    textColor: "text-black",
  },
  AWAITING_ASSET: {
    label: "Awaiting asset",
    bgColor: "bg-slate-400",
    bgColorOpacity: "bg-slate-400/30",
    textColor: "text-slate-400",
  },
  PENDING_ADMIN_REVIEW: {
    label: "Needs admin review",
    bgColor: "bg-orange-400",
    bgColorOpacity: "bg-orange-600/30",
    textColor: "text-orange-300",
  },
  PENDING_BRAND_REVIEW: {
    label: "In brand review",
    bgColor: "bg-violet-400",
    bgColorOpacity: "bg-violet-400/30",
    textColor: "text-violet-400",
  },
  REJECTED: {
    label: "Rejected (awaiting edits)",
    bgColor: "bg-red-400",
    bgColorOpacity: "bg-red-400/30",
    textColor: "text-red-400",
  },
  APPROVED: {
    label: "Approved",
    bgColor: "bg-green-400",
    bgColorOpacity: "bg-green-400",
    textColor: "text-black",
  },
};
