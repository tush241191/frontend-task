/**
 * Brand Domain Types
 */

export interface Brand {
  id: number;
  name: string;
  description: string;
  logo: string;
  status: BrandStatus;
}

export type BrandStatus = "Active" | "Inactive" | "Pending";

export interface BrandFilters {
  status?: BrandStatus;
  search?: string;
}
