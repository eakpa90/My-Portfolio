import type { NextConfig } from "next";

// On GitHub Actions (GitHub Pages) we build a fully static export served
// from https://eakpa90.github.io/My-Portfolio/. Everywhere else (local dev,
// Vercel, …) Next.js runs normally with no base path or static export.
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isGithubActions
    ? {
        output: "export",
        basePath: "/My-Portfolio",
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
