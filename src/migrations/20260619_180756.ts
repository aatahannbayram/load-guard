import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_users_panel_permissions" AS ENUM(
        'appointments', 'operations', 'patients', 'requests',
        'health-tourism', 'leads', 'booking', 'revenue'
      );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      ALTER TYPE "public"."enum_users_role" ADD VALUE 'doctor';
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    CREATE TABLE IF NOT EXISTS "users_panel_permissions" (
      "order"     integer NOT NULL,
      "parent_id" integer NOT NULL,
      "value"     "enum_users_panel_permissions",
      "id"        serial PRIMARY KEY NOT NULL
    );

    ALTER TABLE "appointments"
      ADD COLUMN IF NOT EXISTS "patient_satisfaction" numeric,
      ADD COLUMN IF NOT EXISTS "patient_feedback" varchar;

    ALTER TABLE "health_tourism_requests"
      ADD COLUMN IF NOT EXISTS "patient_satisfaction" numeric,
      ADD COLUMN IF NOT EXISTS "patient_feedback" varchar;

    ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "linked_doctor_id" integer;

    DO $$ BEGIN
      ALTER TABLE "users_panel_permissions"
        ADD CONSTRAINT "users_panel_permissions_parent_fk"
        FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id")
        ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    CREATE INDEX IF NOT EXISTS "users_panel_permissions_order_idx"
      ON "users_panel_permissions" USING btree ("order");
    CREATE INDEX IF NOT EXISTS "users_panel_permissions_parent_idx"
      ON "users_panel_permissions" USING btree ("parent_id");

    DO $$ BEGIN
      ALTER TABLE "users"
        ADD CONSTRAINT "users_linked_doctor_id_doctors_id_fk"
        FOREIGN KEY ("linked_doctor_id") REFERENCES "public"."doctors"("id")
        ON DELETE set null ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    CREATE INDEX IF NOT EXISTS "users_linked_doctor_idx"
      ON "users" USING btree ("linked_doctor_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "users_panel_permissions" CASCADE;
    ALTER TABLE "users" DROP CONSTRAINT IF EXISTS "users_linked_doctor_id_doctors_id_fk";
    DROP INDEX IF EXISTS "users_linked_doctor_idx";
    ALTER TABLE "appointments"
      DROP COLUMN IF EXISTS "patient_satisfaction",
      DROP COLUMN IF EXISTS "patient_feedback";
    ALTER TABLE "health_tourism_requests"
      DROP COLUMN IF EXISTS "patient_satisfaction",
      DROP COLUMN IF EXISTS "patient_feedback";
    ALTER TABLE "users" DROP COLUMN IF EXISTS "linked_doctor_id";
    DROP TYPE IF EXISTS "public"."enum_users_panel_permissions";
  `)
}
