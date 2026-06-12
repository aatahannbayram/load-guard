import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_care_phase" AS ENUM(
        'intake', 'pre-op', 'operation', 'post-op', 'follow-up', 'completed'
      );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_care_phase" AS ENUM(
        'intake', 'pre-op', 'operation', 'post-op', 'follow-up', 'completed'
      );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    ALTER TABLE "appointments"
      ADD COLUMN IF NOT EXISTS "scheduled_time" varchar,
      ADD COLUMN IF NOT EXISTS "care_phase" "enum_appointments_care_phase" DEFAULT 'intake',
      ADD COLUMN IF NOT EXISTS "operation_reason" varchar,
      ADD COLUMN IF NOT EXISTS "allergies" varchar,
      ADD COLUMN IF NOT EXISTS "clinical_outcome" varchar,
      ADD COLUMN IF NOT EXISTS "clinical_notes" varchar;

    ALTER TABLE "health_tourism_requests"
      ADD COLUMN IF NOT EXISTS "scheduled_time" varchar,
      ADD COLUMN IF NOT EXISTS "care_phase" "enum_health_tourism_requests_care_phase" DEFAULT 'intake',
      ADD COLUMN IF NOT EXISTS "operation_reason" varchar,
      ADD COLUMN IF NOT EXISTS "allergies" varchar,
      ADD COLUMN IF NOT EXISTS "clinical_outcome" varchar,
      ADD COLUMN IF NOT EXISTS "clinical_notes" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "appointments"
      DROP COLUMN IF EXISTS "scheduled_time",
      DROP COLUMN IF EXISTS "care_phase",
      DROP COLUMN IF EXISTS "operation_reason",
      DROP COLUMN IF EXISTS "allergies",
      DROP COLUMN IF EXISTS "clinical_outcome",
      DROP COLUMN IF EXISTS "clinical_notes";

    ALTER TABLE "health_tourism_requests"
      DROP COLUMN IF EXISTS "scheduled_time",
      DROP COLUMN IF EXISTS "care_phase",
      DROP COLUMN IF EXISTS "operation_reason",
      DROP COLUMN IF EXISTS "allergies",
      DROP COLUMN IF EXISTS "clinical_outcome",
      DROP COLUMN IF EXISTS "clinical_notes";

    DROP TYPE IF EXISTS "public"."enum_appointments_care_phase";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_care_phase";
  `);
}
