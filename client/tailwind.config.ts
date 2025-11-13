import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Status badge colors with opacity
    "bg-white/30",
    "bg-slate-400/30",
    "bg-orange-600/30",
    "bg-violet-400/30",
    "bg-red-400/30",
    // Status solid colors
    "bg-white",
    "bg-slate-400",
    "bg-orange-400",
    "bg-orange-600",
    "bg-violet-400",
    "bg-red-400",
    "bg-green-400",
    // Status text colors
    "text-white",
    "text-slate-400",
    "text-orange-300",
    "text-violet-400",
    "text-red-400",
    "text-black",
    // Platform badge colors (from brand page)
    "bg-red-950",
    "bg-sky-950",
    "text-red-300",
    "text-sky-300",
  ],
  theme: {
    extend: {
      aspectRatio: {
        "9 / 16": "9 / 16",
      },
    },
  },
  plugins: [],
} satisfies Config;
