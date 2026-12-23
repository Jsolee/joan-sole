import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.joan-sole.com" }],
        destination: "https://joan-sole.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
