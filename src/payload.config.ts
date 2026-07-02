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
import { Doctors } from "@/collections/Doctors";
import { Services } from "@/collections/Services";
import { Departments } from "@/collections/Departments";
import { Gallery } from "@/collections/Gallery";
import { BlogPosts } from "@/collections/BlogPosts";
import { Pages } from "@/collections/Pages";
import { Appointments } from "@/collections/Appointments";
import { HealthTourismRequests } from "@/collections/HealthTourismRequests";
import { Patients } from "@/collections/Patients";
import { PatientFiles } from "@/collections/PatientFiles";
import { TeamSchedule } from "@/collections/TeamSchedule";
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
      titleSuffix: " | See Well CMS",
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
      { code: "sq", label: "Shqip" },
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
    Services,
    Doctors,
    Departments,
    BlogPosts,
    Pages,
    Gallery,
    Media,
    TeamSchedule,
    // Requests (patient data)
    Patients,
    PatientFiles,
    Appointments,
    HealthTourismRequests,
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
      max: 1,
      idleTimeoutMillis: 10_000,
    },
    // Schema changes are applied via migrations (npm run migrate),
    // never via interactive dev push, predictable for Supabase/Vercel.
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
});
