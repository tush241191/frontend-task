// TypeScript interfaces
export interface Asset {
  id: number;
  status: string;
  // Add more fields as needed
}

export interface Comment {
  id: number;
  assetId: number;
  name: string;
  comment: string;
  timestamp: string;
}

export type AssetStatus =
  | "AWAITING_ASSET"
  | "PENDING_ADMIN_REVIEW"
  | "PENDING_BRAND_REVIEW"
  | "APPROVED"
  | "REJECTED";
