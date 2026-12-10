import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig = {
  // This landing app is its own workspace root inside the monorepo.
  outputFileTracingRoot: path.join(path.dirname(fileURLToPath(import.meta.url))),
  // GitHub Pages is static-only: export a plain HTML site into out/.
  output: "export",
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
