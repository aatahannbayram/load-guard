import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from "@payloadcms/next/withPayload";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // pdfkit reads font metrics from disk relative to its own __dirname at runtime —
  // bundling it rewrites that path and breaks the lookup, so keep it a real require().
  serverExternalPackages: ["pdfkit"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Supabase session pooler allows ~15 connections — keep SSG workers minimal.
  experimental: {
    staticGenerationRetryCount: 2,
    staticGenerationMaxConcurrency: 1,
    staticGenerationMinPagesPerWorker: 50,
  },
};

export default withPayload(withNextIntl(nextConfig));
