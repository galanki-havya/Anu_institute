import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    open: true,
    // Enables client-side routing for all paths
    historyApiFallback: true,
  },
  build: {
    rollupOptions: {
      output: {
        // Manual chunk splitting: each branch is its own chunk
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-icons": ["lucide-react"],
          "branch-paramedical": ["./src/branches/paramedical/BranchApp.jsx"],
          "branch-defence":     ["./src/branches/defence/BranchApp.jsx"],
          "branch-engineering": ["./src/branches/engineering/BranchApp.jsx"],
          "branch-nursing":     ["./src/branches/nursing/BranchApp.jsx"],
          "branch-degree":      ["./src/branches/degree/BranchApp.jsx"],
          "branch-junior":      ["./src/branches/junior/BranchApp.jsx"],
          "branch-medical":     ["./src/branches/medical/BranchApp.jsx"],
        },
      },
    },
  },
});
