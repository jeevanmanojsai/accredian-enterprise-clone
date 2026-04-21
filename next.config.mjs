import { fileURLToPath } from "node:url";

const nextConfig = {
  distDir: ".next-app",
  turbopack: {
    root: fileURLToPath(new URL("./", import.meta.url)),
  },
};

export default nextConfig;
