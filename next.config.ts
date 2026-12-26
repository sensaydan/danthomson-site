import type { NextConfig } from "next";

// Vercel's comment toolbar only loads on preview deployments.
const toolbar =
  process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";
const devEval = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

// 'unsafe-inline' is needed because the pages are static: Next.js inlines its
// bootstrap scripts, and per-request nonces would force dynamic rendering.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devEval}${toolbar}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${toolbar}`,
  `frame-src ${toolbar ? toolbar.trim() : "'none'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Only this site's own images may be resized. No remote hosts.
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/covers/**", search: "" },
    ],
    remotePatterns: [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Canonicalise www → apex on the .co.uk host only. Host-scoped so
      // preview deployments on *.vercel.app are unaffected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.danthomson.co.uk" }],
        destination: "https://danthomson.co.uk/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
