import { defineNitroConfig } from "nitropack/config";

// https://nitro.build/config
export default defineNitroConfig({
  compatibilityDate: "latest",
  srcDir: "server",
  vercel: {
    config: {
      runtime: "nodejs20.x",
    },
  },
});
