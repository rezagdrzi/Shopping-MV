import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

// Discover photography at build/dev startup; absent files never become image requests.
function imagePaths(directory: string, prefix = "/images"): string[] {
  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  return entries.flatMap((entry) => {
    const path = `${prefix}/${entry.name}`;
    return entry.isDirectory() ? imagePaths(join(directory, entry.name), path) : entry.isFile() ? [path] : [];
  });
}

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "standalone",
  env: {
    NEXT_PUBLIC_STOREFRONT_IMAGES: JSON.stringify(imagePaths(join(process.cwd(), "public", "images"))),
  },
};

export default nextConfig;
