import type { NextConfig } from "next";

const domain = "https://andreaskristianto.com";

const config: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          { type: "host", value: "andreaskristianto.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: `${domain}/:path*`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.andreaskristianto.com" }],
        destination: `${domain}/:path*`,
        permanent: true,
      },
      // The old address. Sent emails still load their signature images from it,
      // and Google checks its verification file there.
      {
        source: "/:path((?!email-signature/|google).*)",
        has: [{ type: "host", value: "(?:www\\.)?andreaskristianto\\.site" }],
        destination: `${domain}/:path`,
        permanent: true,
      },
    ];
  },
};

export default config;
