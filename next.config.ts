import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/MYCOMPANY" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/MYCOMPANY" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
