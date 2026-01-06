import createNextIntlPlugin from "next-intl/plugin";

const nextIntlPlugin = createNextIntlPlugin();

const nextConfig = {
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: { exportType: "default" }
          }
        ],
        as: "*.js"
      }
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: "https" as const,
        hostname: "a.storyblok.com",
        port: undefined,
        pathname: "/**"
      }
    ]
  }
};

export default nextIntlPlugin(nextConfig);
