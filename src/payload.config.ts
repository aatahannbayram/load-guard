import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { en } from "@payloadcms/translations/languages/en";
import { tr } from "@payloadcms/translations/languages/tr";
import sharp from "sharp";

import { Users } from "@/collections/Users";
import { Media } from "@/collections/Media";
import { Documents } from "@/collections/Documents";
import { Products } from "@/collections/Products";
import { BlogPosts } from "@/collections/BlogPosts";
import { Pages } from "@/collections/Pages";
import { Companies } from "@/collections/Companies";
import { Contacts } from "@/collections/Contacts";
import { Deals } from "@/collections/Deals";
import { Quotes } from "@/collections/Quotes";
import { Activities } from "@/collections/Activities";
import { AuditLogs } from "@/collections/AuditLogs";
import { Settings } from "@/globals/Settings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    // Next.js 16 dev streaming can mismatch Payload's inline @layer style in <head>.
    suppressHydrationWarning: true,
    meta: {
      titleSuffix: " | Load Guard Solutions CMS",
    },
    avatar: "default",
    components: {
      beforeNav: ["@/components/admin/AdminBeforeNav#AdminBeforeNav"],
      beforeDashboard: [
        "@/components/admin/AdminDashboardBanner#AdminDashboardBanner",
      ],
      graphics: {
        Icon: "@/components/admin/AdminIcon#AdminIcon",
      },
    },
  },
  localization: {
    locales: [
      { code: "en", label: "English" },
      { code: "tr", label: "Türkçe" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  i18n: {
    supportedLanguages: { en, tr },
    fallbackLanguage: "en",
  },
  collections: [
    // Content
    Products,
    BlogPosts,
    Pages,
    Media,
    Documents,
    // CRM
    Companies,
    Contacts,
    Deals,
    Quotes,
    Activities,
    // System
    Users,
    AuditLogs,
  ],
  globals: [Settings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
      max: 5,
      idleTimeoutMillis: 10_000,
      // Supabase requires SSL; without it pg reports a misleading "password
      // authentication failed" instead of the real SSL negotiation failure.
      // Skip for local (non-Supabase) Postgres, which has no SSL configured.
      ...(/localhost|127\.0\.0\.1/.test(process.env.DATABASE_URI || "")
        ? {}
        : { ssl: { rejectUnauthorized: false } }),
    },
    // Schema changes are applied via migrations (npm run migrate),
    // never via interactive dev push, predictable for Supabase/Vercel.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
});
