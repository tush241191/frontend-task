import { mockBrands } from "@/data/brands";
import { Brand } from "@/types";
import { appConfig } from "@/config/app.config";
import axios from "axios";

class BrandsService {
  /**
   * Fetch all brands
   */
  async getAllBrands(): Promise<Brand[]> {
    if (appConfig.features.useMockData) {
      // Simulate API delay for realistic behavior
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockBrands;
    }

    // Real API call
    const response = await axios.get<Brand[]>(
      `${appConfig.api.baseUrl}/api/brands`
    );
    return response.data;
  }

  /**
   * Fetch a single brand by ID
   */
  async getBrandById(id: number): Promise<Brand | null> {
    if (appConfig.features.useMockData) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 200));
      return mockBrands.find((brand) => brand.id === id) || null;
    }

    // Real API call
    try {
      const response = await axios.get<Brand>(
        `${appConfig.api.baseUrl}/api/brands/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }
}

// Export singleton instance
export const brandsService = new BrandsService();
