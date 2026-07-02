import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_patients_blood_type" AS ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', '0+', '0-'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN CREATE TYPE "public"."enum_patient_files_file_type" AS ENUM('xray', 'film', 'consent', 'other'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN CREATE TYPE "public"."enum_appointments_payment_method" AS ENUM('cash', 'card', 'transfer', 'insurance'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE TABLE IF NOT EXISTS "patients" (
      "id" serial PRIMARY KEY NOT NULL,
      "patient_id" varchar,
      "first_name" varchar NOT NULL,
      "last_name" varchar NOT NULL,
      "phone" varchar NOT NULL,
      "email" varchar,
      "date_of_birth" timestamp(3) with time zone,
      "national_id" varchar,
      "blood_type" "enum_patients_blood_type",
      "known_allergies" varchar,
      "notes" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "patient_files" (
      "id" serial PRIMARY KEY NOT NULL,
      "file_type" "enum_patient_files_file_type" NOT NULL,
      "patient_id" integer,
      "appointment_ref_id" integer,
      "note" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "url" varchar,
      "thumbnail_u_r_l" varchar,
      "filename" varchar,
      "mime_type" varchar,
      "filesize" numeric,
      "width" numeric,
      "height" numeric,
      "focal_x" numeric,
      "focal_y" numeric
    );

    CREATE TABLE IF NOT EXISTS "appointments_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "patient_files_id" integer
    );

    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "patient_id" integer;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "arrival_date" timestamp(3) with time zone;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "departure_date" timestamp(3) with time zone;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "amount_paid" numeric;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "payment_method" "enum_appointments_payment_method";
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "exam_date" timestamp(3) with time zone;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "doctor_signed_at" timestamp(3) with time zone;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "chief_complaint" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "va_o_d" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "va_o_s" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "iop_o_d" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "iop_o_s" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "exam_findings" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "exam_diagnosis" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "prescription" varchar;
    ALTER TABLE "appointments" ADD COLUMN IF NOT EXISTS "follow_up_instructions" varchar;
    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "patients_id" integer;
    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "patient_files_id" integer;

    DO $$ BEGIN ALTER TABLE "patient_files" ADD CONSTRAINT "patient_files_patient_id_patients_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patients"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "patient_files" ADD CONSTRAINT "patient_files_appointment_ref_id_appointments_id_fk" FOREIGN KEY ("appointment_ref_id") REFERENCES "public"."appointments"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "appointments_rels" ADD CONSTRAINT "appointments_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."appointments"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "appointments_rels" ADD CONSTRAINT "appointments_rels_patient_files_fk" FOREIGN KEY ("patient_files_id") REFERENCES "public"."patient_files"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "appointments" ADD CONSTRAINT "appointments_patient_id_patients_id_fk" FOREIGN KEY ("patient_id") REFERENCES "public"."patients"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_patients_fk" FOREIGN KEY ("patients_id") REFERENCES "public"."patients"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_patient_files_fk" FOREIGN KEY ("patient_files_id") REFERENCES "public"."patient_files"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE UNIQUE INDEX IF NOT EXISTS "patients_patient_id_idx" ON "patients" USING btree ("patient_id");
    CREATE INDEX IF NOT EXISTS "patients_updated_at_idx" ON "patients" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "patients_created_at_idx" ON "patients" USING btree ("created_at");
    CREATE INDEX IF NOT EXISTS "patient_files_patient_idx" ON "patient_files" USING btree ("patient_id");
    CREATE INDEX IF NOT EXISTS "patient_files_appointment_ref_idx" ON "patient_files" USING btree ("appointment_ref_id");
    CREATE INDEX IF NOT EXISTS "patient_files_updated_at_idx" ON "patient_files" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "patient_files_created_at_idx" ON "patient_files" USING btree ("created_at");
    CREATE UNIQUE INDEX IF NOT EXISTS "patient_files_filename_idx" ON "patient_files" USING btree ("filename");
    CREATE INDEX IF NOT EXISTS "appointments_rels_order_idx" ON "appointments_rels" USING btree ("order");
    CREATE INDEX IF NOT EXISTS "appointments_rels_parent_idx" ON "appointments_rels" USING btree ("parent_id");
    CREATE INDEX IF NOT EXISTS "appointments_rels_path_idx" ON "appointments_rels" USING btree ("path");
    CREATE INDEX IF NOT EXISTS "appointments_rels_patient_files_id_idx" ON "appointments_rels" USING btree ("patient_files_id");
    CREATE INDEX IF NOT EXISTS "appointments_patient_idx" ON "appointments" USING btree ("patient_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_patients_id_idx" ON "payload_locked_documents_rels" USING btree ("patients_id");
    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_patient_files_id_idx" ON "payload_locked_documents_rels" USING btree ("patient_files_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "patients" CASCADE;
    DROP TABLE IF EXISTS "patient_files" CASCADE;
    DROP TABLE IF EXISTS "appointments_rels" CASCADE;
    ALTER TABLE "appointments" DROP CONSTRAINT IF EXISTS "appointments_patient_id_patients_id_fk";
    ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_patients_fk";
    ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_patient_files_fk";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "patient_id";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "arrival_date";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "departure_date";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "amount_paid";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "payment_method";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "exam_date";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "doctor_signed_at";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "chief_complaint";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "va_o_d";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "va_o_s";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "iop_o_d";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "iop_o_s";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "exam_findings";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "exam_diagnosis";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "prescription";
    ALTER TABLE "appointments" DROP COLUMN IF EXISTS "follow_up_instructions";
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "patients_id";
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "patient_files_id";
    DROP TYPE IF EXISTS "public"."enum_patients_blood_type";
    DROP TYPE IF EXISTS "public"."enum_patient_files_file_type";
    DROP TYPE IF EXISTS "public"."enum_appointments_payment_method";
  `)
}
