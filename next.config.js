const withBundleAnalyzer = require("@next/bundle-analyzer")

/** @type {import('next').NextConfig} */
const config = {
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
      { protocol: "https", hostname: "cdn.floy.ir", pathname: "/**" },
      { protocol: "https", hostname: "commons.wikimedia.org", pathname: "/**" },
    ],
  },
}

module.exports = async () => {
  const { env } = await import("./env.mjs")
  return env.ANALYZE ? withBundleAnalyzer({ enabled: env.ANALYZE })(config) : config
}
