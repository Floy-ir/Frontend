import withBundleAnalyzer from "@next/bundle-analyzer"
import { type NextConfig } from "next"

import { env } from "./env.mjs"

const config: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  trailingSlash: true,
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.floy.ir",
        pathname: "/**", // Allow all paths
      },
      {
        protocol: "https",
        hostname: "commons.wikimedia.org",
        pathname: "/**", // Allow all paths
      },
      {
        protocol: "https",
        hostname: "cdn.alibaba.ir",
        pathname: "/**", // Allow all paths
      },
      {
        protocol: "https",
        hostname: "www.flytoday.ir",
        pathname: "/**", // Allow all paths
      },
    ],
  },
}

export default env.ANALYZE ? withBundleAnalyzer({ enabled: env.ANALYZE })(config) : config
