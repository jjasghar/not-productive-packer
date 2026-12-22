import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from 'vite-plugin-svgr';
import { VitePWA } from "vite-plugin-pwa";

const base = "/not-productive-packer/";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      jsxImportSource: "@emotion/react",
    }),
    svgr(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["Logo.png", "apple-touch-icon.png"],
      manifest: {
        name: "FICSIT Productive Packer Deluxe",
        short_name: "Productive Packer",
        description: "A Satisfactory mini game: pack blocks into packages.",
        theme_color: "#29a995",
        background_color: "#29a995",
        display: "fullscreen",
        orientation: "any",
        start_url: base,
        scope: base,
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        // Cache everything, including the large music files, for offline play
        globPatterns: ["**/*.{js,css,html,png,svg,mp3}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: `${base}index.html`,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts",
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  base,
  server: {
    port: 8080,
    allowedHosts: ["0.tcp.jp.ngrok.io"],
  },
});
