// Nitro API URLs
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export const ENDPOINTS = {
  ASSETS: `${API_BASE_URL}/api/assets`,
  ASSET_BY_ID: (id: string) => `${API_BASE_URL}/api/assets/${id}`,
  ASSET_COMMENTS: (id: string) => `${API_BASE_URL}/api/assets/${id}/comments`,
};
