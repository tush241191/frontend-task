/**
 * Centralized Type Exports
 * Import all types from here: import { Brand, Asset } from '@/types'
 */

export * from "./brand.types";
export * from "./asset.types";

/**
 * Common/Shared Types
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  statusCode: number;
  statusMessage: string;
  data?: unknown;
}
