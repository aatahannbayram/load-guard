import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "settings"
      ADD COLUMN IF NOT EXISTS "analytics_ga4_measurement_id" varchar,
      ADD COLUMN IF NOT EXISTS "analytics_gtm_container_id" varchar,
      ADD COLUMN IF NOT EXISTS "analytics_google_ads_customer_id" varchar,
      ADD COLUMN IF NOT EXISTS "analytics_meta_pixel_id" varchar,
      ADD COLUMN IF NOT EXISTS "analytics_search_console_property" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "settings"
      DROP COLUMN IF EXISTS "analytics_ga4_measurement_id",
      DROP COLUMN IF EXISTS "analytics_gtm_container_id",
      DROP COLUMN IF EXISTS "analytics_google_ads_customer_id",
      DROP COLUMN IF EXISTS "analytics_meta_pixel_id",
      DROP COLUMN IF EXISTS "analytics_search_console_property";
  `);
}
