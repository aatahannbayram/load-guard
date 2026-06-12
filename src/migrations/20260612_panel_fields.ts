import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_source" AS ENUM('web', 'phone', 'walk-in');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_source" AS ENUM('web', 'phone', 'referral');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    ALTER TABLE "appointments"
      ADD COLUMN IF NOT EXISTS "source" "enum_appointments_source" DEFAULT 'web',
      ADD COLUMN IF NOT EXISTS "assigned_doctor_id" integer,
      ADD COLUMN IF NOT EXISTS "panel_notes" varchar;

    ALTER TABLE "health_tourism_requests"
      ADD COLUMN IF NOT EXISTS "source" "enum_health_tourism_requests_source" DEFAULT 'web',
      ADD COLUMN IF NOT EXISTS "assigned_doctor_id" integer,
      ADD COLUMN IF NOT EXISTS "travel_window" varchar,
      ADD COLUMN IF NOT EXISTS "needs_translator" boolean DEFAULT false,
      ADD COLUMN IF NOT EXISTS "accommodation_needed" boolean DEFAULT false,
      ADD COLUMN IF NOT EXISTS "internal_notes" varchar;

    DO $$ BEGIN
      ALTER TABLE "appointments"
        ADD CONSTRAINT "appointments_assigned_doctor_id_doctors_id_fk"
        FOREIGN KEY ("assigned_doctor_id") REFERENCES "public"."doctors"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "health_tourism_requests"
        ADD CONSTRAINT "health_tourism_requests_assigned_doctor_id_doctors_id_fk"
        FOREIGN KEY ("assigned_doctor_id") REFERENCES "public"."doctors"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "appointments"
      DROP COLUMN IF EXISTS "source",
      DROP COLUMN IF EXISTS "assigned_doctor_id",
      DROP COLUMN IF EXISTS "panel_notes";

    ALTER TABLE "health_tourism_requests"
      DROP COLUMN IF EXISTS "source",
      DROP COLUMN IF EXISTS "assigned_doctor_id",
      DROP COLUMN IF EXISTS "travel_window",
      DROP COLUMN IF EXISTS "needs_translator",
      DROP COLUMN IF EXISTS "accommodation_needed",
      DROP COLUMN IF EXISTS "internal_notes";

    DROP TYPE IF EXISTS "public"."enum_appointments_source";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_source";
  `);
}
