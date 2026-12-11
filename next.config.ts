import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy.
 * - Scripts: only from this site. 'unsafe-inline' is needed for the small
 *   inline bootstrap scripts that Next.js emits on statically generated pages
 *   (nonces would force every page to render dynamically).
 * - Frames: only Google Maps (contact page).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Never ship readable source code to visitors' browsers.
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
  },
  experimental: {
    // Room for a 4 MB image upload from the admin (the default is 1 MB).
    serverActions: { bodySizeLimit: "4.5mb" },
  },
  // Old service pages (before the site focused on corporate carpet, sofa,
  // curtain and blind cleaning) redirect to their nearest replacement.
  async redirects() {
    return [
      { source: "/services/carpet-curtain", destination: "/services/carpet-cleaning", permanent: true },
      { source: "/services/sofa-mattress", destination: "/services/sofa-cleaning", permanent: true },
      { source: "/services/office-janitorial", destination: "/services", permanent: true },
      { source: "/services/deep-post-construction", destination: "/services", permanent: true },
      { source: "/services/car-seat-upholstery", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
