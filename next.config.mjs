/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  experimental: {
    // Request limit for Server Actions
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "cbgcek.dev" }],
        destination: "https://www.cbgcek.dev/:path*",
        statusCode: 301,
      },
      {
        source: "/home",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/about",
        destination: "/about-us",
        statusCode: 301,
      },
      {
        source: "/developers/devs",
        destination: "/developers",
        statusCode: 301,
      },
      {
        source: "/team",
        destination: "/developers",
        statusCode: 301,
      },
      {
        source: "/members",
        destination: "/developers",
        statusCode: 301,
      },
      {
        source: "/hackverse",
        destination: "/events/hackverse",
        statusCode: 301,
      },
      {
        source: "/sessions",
        destination: "/events/sessions",
        statusCode: 301,
      },
      {
        source: "/tech-talks",
        destination: "/events/sessions",
        statusCode: 301,
      },
      {
        source: "/ideathon",
        destination: "/events/ideathon",
        statusCode: 301,
      },
      {
        source: "/events/9-lock",
        destination: "/events",
        statusCode: 301,
      },
      {
        source: "/events/codechef",
        destination: "/events",
        statusCode: 301,
      },
      {
        source: "/legal/privacy-policy",
        destination: "/privacy",
        statusCode: 301,
      },
      {
        source: "/legal/terms-and-conditions",
        destination: "/terms",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
