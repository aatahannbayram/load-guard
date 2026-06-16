import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "appointments"
      ADD COLUMN IF NOT EXISTS "patient_satisfaction" numeric,
      ADD COLUMN IF NOT EXISTS "patient_feedback" varchar;

    ALTER TABLE "health_tourism_requests"
      ADD COLUMN IF NOT EXISTS "patient_satisfaction" numeric,
      ADD COLUMN IF NOT EXISTS "patient_feedback" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "appointments"
      DROP COLUMN IF EXISTS "patient_satisfaction",
      DROP COLUMN IF EXISTS "patient_feedback";

    ALTER TABLE "health_tourism_requests"
      DROP COLUMN IF EXISTS "patient_satisfaction",
      DROP COLUMN IF EXISTS "patient_feedback";
  `);
}
