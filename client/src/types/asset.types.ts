/**
 * Asset Domain Types
 */

export interface Asset {
  id: number;
  creator: Creator;
  assetUrl: string;
  thumbnailUrl: string;
  caption: string;
  soundUrl: string;
  status: AssetStatus;
  deliverable: Deliverable;
}

export interface Creator {
  id: number;
  handle: string;
  name: string;
  profilePictureUrl: string;
}

export interface Deliverable {
  id: number;
  brief: Brief;
  title: string;
  deadline: string | null;
  submissionOrigin: SubmissionOrigin;
  fees: number | null;
}

export interface Brief {
  id: number;
  name: string;
}

export type AssetStatus =
  | "AWAITING_ASSET"
  | "PENDING_ADMIN_REVIEW"
  | "PENDING_BRAND_REVIEW"
  | "APPROVED"
  | "REJECTED";

export type SubmissionOrigin = "TIKTOK" | "INSTAGRAM" | "YOUTUBE" | "MANUAL";

export interface AssetFilters {
  status?: AssetStatus;
  creatorId?: number;
  brandId?: number;
}

export interface Comment {
  id: number;
  name: string;
  comment: string;
  timestamp: string;
}
