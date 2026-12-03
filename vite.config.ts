import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

const basePath = process.env.GITHUB_ACTIONS ? "/Krishi-OS/" : "/";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: basePath,
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      manifestFilename: "manifest.webmanifest",
      includeAssets: [
        "krishios-favicon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/icon-maskable-512.png",
        "icons/apple-touch-icon.png",
      ],
      manifest: {
        id: basePath,
        name: "KrishiOS - Smart Farming Operating System",
        short_name: "KrishiOS",
        description:
          "কৃষিOS: AI-powered smart farming, crop disease detection, voice advisor, livestock, fisheries, and market prices for Bangladesh.",
        start_url: basePath,
        scope: basePath,
        display: "standalone",
        orientation: "portrait-primary",
        background_color: "#f7fbf6",
        theme_color: "#166534",
        lang: "bn",
        categories: ["agriculture", "productivity", "utilities"],
        icons: [
          {
            src: "icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        globPatterns: ["**/*.{js,css,html,png,svg,webp,woff2}"],
        globIgnores: ["**/videos/**", "**/downloads/**"],
        navigateFallback: "index.html",
        navigateFallbackDenylist: [/\/videos\//, /\/downloads\//],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
