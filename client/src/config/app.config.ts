/**
 * Application Configuration
 * Centralized configuration for the entire application
 */

export const appConfig = {
  /**
   * API Configuration
   */
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
    timeout: 30000, // 30 seconds
  },

  /**
   * Feature Flags
   */
  features: {
    useMockData: true, // Toggle between mock and real API
    enableAnalytics: false,
    enableDebugMode: process.env.NODE_ENV === "development",
  },

  /**
   * App Metadata
   */
  app: {
    name: "Kyra Assets Management",
    version: "1.0.0",
    description: "Asset management platform for brands and creators",
  },

  /**
   * Pagination
   */
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
  },
} as const;

export type AppConfig = typeof appConfig;
