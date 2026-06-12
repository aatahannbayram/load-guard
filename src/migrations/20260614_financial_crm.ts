import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_currency" AS ENUM('eur', 'usd', 'try', 'all');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_payment_status" AS ENUM('unpaid', 'partial', 'paid');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_lead_stage" AS ENUM(
        'inquiry', 'contacted', 'qualified', 'proposal', 'won', 'lost'
      );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_appointments_lead_priority" AS ENUM('low', 'normal', 'high');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_currency" AS ENUM('eur', 'usd', 'try', 'all');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_payment_status" AS ENUM('unpaid', 'partial', 'paid');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_lead_stage" AS ENUM(
        'inquiry', 'contacted', 'qualified', 'proposal', 'won', 'lost'
      );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    DO $$ BEGIN
      CREATE TYPE "public"."enum_health_tourism_requests_lead_priority" AS ENUM('low', 'normal', 'high');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;

    ALTER TABLE "appointments"
      ADD COLUMN IF NOT EXISTS "quoted_price" numeric,
      ADD COLUMN IF NOT EXISTS "doctor_payout" numeric,
      ADD COLUMN IF NOT EXISTS "other_costs" numeric,
      ADD COLUMN IF NOT EXISTS "currency" "enum_appointments_currency" DEFAULT 'eur',
      ADD COLUMN IF NOT EXISTS "payment_status" "enum_appointments_payment_status" DEFAULT 'unpaid',
      ADD COLUMN IF NOT EXISTS "lead_stage" "enum_appointments_lead_stage" DEFAULT 'inquiry',
      ADD COLUMN IF NOT EXISTS "lead_priority" "enum_appointments_lead_priority" DEFAULT 'normal',
      ADD COLUMN IF NOT EXISTS "follow_up_date" timestamp(3) with time zone,
      ADD COLUMN IF NOT EXISTS "crm_notes" varchar;

    ALTER TABLE "health_tourism_requests"
      ADD COLUMN IF NOT EXISTS "quoted_price" numeric,
      ADD COLUMN IF NOT EXISTS "doctor_payout" numeric,
      ADD COLUMN IF NOT EXISTS "other_costs" numeric,
      ADD COLUMN IF NOT EXISTS "currency" "enum_health_tourism_requests_currency" DEFAULT 'eur',
      ADD COLUMN IF NOT EXISTS "payment_status" "enum_health_tourism_requests_payment_status" DEFAULT 'unpaid',
      ADD COLUMN IF NOT EXISTS "lead_stage" "enum_health_tourism_requests_lead_stage" DEFAULT 'inquiry',
      ADD COLUMN IF NOT EXISTS "lead_priority" "enum_health_tourism_requests_lead_priority" DEFAULT 'normal',
      ADD COLUMN IF NOT EXISTS "follow_up_date" timestamp(3) with time zone,
      ADD COLUMN IF NOT EXISTS "crm_notes" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "appointments"
      DROP COLUMN IF EXISTS "quoted_price",
      DROP COLUMN IF EXISTS "doctor_payout",
      DROP COLUMN IF EXISTS "other_costs",
      DROP COLUMN IF EXISTS "currency",
      DROP COLUMN IF EXISTS "payment_status",
      DROP COLUMN IF EXISTS "lead_stage",
      DROP COLUMN IF EXISTS "lead_priority",
      DROP COLUMN IF EXISTS "follow_up_date",
      DROP COLUMN IF EXISTS "crm_notes";

    ALTER TABLE "health_tourism_requests"
      DROP COLUMN IF EXISTS "quoted_price",
      DROP COLUMN IF EXISTS "doctor_payout",
      DROP COLUMN IF EXISTS "other_costs",
      DROP COLUMN IF EXISTS "currency",
      DROP COLUMN IF EXISTS "payment_status",
      DROP COLUMN IF EXISTS "lead_stage",
      DROP COLUMN IF EXISTS "lead_priority",
      DROP COLUMN IF EXISTS "follow_up_date",
      DROP COLUMN IF EXISTS "crm_notes";

    DROP TYPE IF EXISTS "public"."enum_appointments_currency";
    DROP TYPE IF EXISTS "public"."enum_appointments_payment_status";
    DROP TYPE IF EXISTS "public"."enum_appointments_lead_stage";
    DROP TYPE IF EXISTS "public"."enum_appointments_lead_priority";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_currency";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_payment_status";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_lead_stage";
    DROP TYPE IF EXISTS "public"."enum_health_tourism_requests_lead_priority";
  `);
}
