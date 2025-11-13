import { OpenAPI } from "./api";

// Configure the API base URL
OpenAPI.BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
