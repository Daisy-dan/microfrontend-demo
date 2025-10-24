import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 7100,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    proxy: {
      "/user-management": {
        target: "http://localhost:7101",
        changeOrigin: true,
        // rewrite: (path) => {
        //   const newPath = path.replace("/userManagement", "");
        //   console.log("newPath", newPath);
        //   return newPath;
        // },
      },
    },
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
