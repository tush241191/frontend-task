export default defineEventHandler((event) => {
  // Set CORS headers
  setResponseHeaders(event, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Credentials": "true",
  });

  // Handle preflight requests
  if (event.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }
});
