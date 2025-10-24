// import { resolve } from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import qiankun from "vite-plugin-qiankun";

export default defineConfig({
  plugins: [
    react(),
    qiankun("user-management", {
      // 替换为你的微应用名
      useDevMode: true, // 开发模式下也启用
    }),
  ],
  server: {
    port: 7101,
    origin: "http://localhost:7101",
    cors: true,
  },
  base: "/user-management/", // 重要：设置构建后的基础路径
  build: {
    outDir: "dist/user-management",
    assetsDir: "assets",
    // rollupOptions: {
    //   input: {
    //     main: resolve(__dirname, "index.html"),
    //     qiankun: resolve(__dirname, "src/qiankun-simple.js"),
    //   },
    // output: {
    //   // 不使用 module 格式
    //   format: "iife", // 使用 IIFE 立即执行函数
    //   // 确保资源文件路径正确
    //   chunkFileNames: "assets/js/[name]-[hash].js",
    //   entryFileNames: "assets/js/[name]-[hash].js",
    //   assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
    // },
    // },
  },
});
