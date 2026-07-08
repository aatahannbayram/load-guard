import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_settings_export_info_incoterms" AS ENUM('EXW', 'FOB', 'CIF', 'CFR', 'DAP', 'DDP');
  CREATE TABLE "settings_export_info_incoterms" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_settings_export_info_incoterms",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "settings_export_info_certifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  ALTER TABLE "settings" ALTER COLUMN "contact_phone" DROP DEFAULT;
  ALTER TABLE "settings" ALTER COLUMN "contact_mobile" DROP DEFAULT;
  ALTER TABLE "settings" ALTER COLUMN "contact_email" DROP DEFAULT;
  ALTER TABLE "settings" ALTER COLUMN "social_facebook" DROP DEFAULT;
  ALTER TABLE "settings" ALTER COLUMN "social_instagram" DROP DEFAULT;
  ALTER TABLE "settings_locales" ALTER COLUMN "contact_address" DROP DEFAULT;
  ALTER TABLE "settings_locales" ALTER COLUMN "working_hours_weekdays" DROP DEFAULT;
  ALTER TABLE "settings_locales" ALTER COLUMN "working_hours_saturday" DROP DEFAULT;
  ALTER TABLE "settings" ADD COLUMN "social_linkedin" varchar;
  ALTER TABLE "settings" ADD COLUMN "export_info_catalog_id" integer;
  ALTER TABLE "settings_locales" ADD COLUMN "export_info_production_capacity" varchar;
  ALTER TABLE "settings_locales" ADD COLUMN "export_info_moq" varchar;
  ALTER TABLE "settings_locales" ADD COLUMN "export_info_lead_time" varchar;
  ALTER TABLE "settings_export_info_incoterms" ADD CONSTRAINT "settings_export_info_incoterms_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_export_info_certifications" ADD CONSTRAINT "settings_export_info_certifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "settings_export_info_incoterms_order_idx" ON "settings_export_info_incoterms" USING btree ("order");
  CREATE INDEX "settings_export_info_incoterms_parent_idx" ON "settings_export_info_incoterms" USING btree ("parent_id");
  CREATE INDEX "settings_export_info_certifications_order_idx" ON "settings_export_info_certifications" USING btree ("_order");
  CREATE INDEX "settings_export_info_certifications_parent_id_idx" ON "settings_export_info_certifications" USING btree ("_parent_id");
  ALTER TABLE "settings" ADD CONSTRAINT "settings_export_info_catalog_id_documents_id_fk" FOREIGN KEY ("export_info_catalog_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "settings_export_info_export_info_catalog_idx" ON "settings" USING btree ("export_info_catalog_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings_export_info_incoterms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_export_info_certifications" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "settings_export_info_incoterms" CASCADE;
  DROP TABLE "settings_export_info_certifications" CASCADE;
  ALTER TABLE "settings" DROP CONSTRAINT "settings_export_info_catalog_id_documents_id_fk";
  
  DROP INDEX "settings_export_info_export_info_catalog_idx";
  ALTER TABLE "settings" ALTER COLUMN "contact_phone" SET DEFAULT '+355 67 600 8778';
  ALTER TABLE "settings" ALTER COLUMN "contact_mobile" SET DEFAULT '+355 67 600 8778';
  ALTER TABLE "settings" ALTER COLUMN "contact_email" SET DEFAULT 'info@seewell.com.al';
  ALTER TABLE "settings" ALTER COLUMN "social_facebook" SET DEFAULT 'https://www.facebook.com/seewell.eyeclinic';
  ALTER TABLE "settings" ALTER COLUMN "social_instagram" SET DEFAULT 'https://www.instagram.com/seewell_eyeclinic';
  ALTER TABLE "settings_locales" ALTER COLUMN "contact_address" SET DEFAULT 'Rruga Ibrahim Rugova, Bllok (next to Cioccolatitaliani), 1019 Tirana, Albania';
  ALTER TABLE "settings_locales" ALTER COLUMN "working_hours_weekdays" SET DEFAULT 'Monday – Friday: 09:00 – 19:30';
  ALTER TABLE "settings_locales" ALTER COLUMN "working_hours_saturday" SET DEFAULT 'Saturday: 09:00 – 15:00';
  ALTER TABLE "settings" DROP COLUMN "social_linkedin";
  ALTER TABLE "settings" DROP COLUMN "export_info_catalog_id";
  ALTER TABLE "settings_locales" DROP COLUMN "export_info_production_capacity";
  ALTER TABLE "settings_locales" DROP COLUMN "export_info_moq";
  ALTER TABLE "settings_locales" DROP COLUMN "export_info_lead_time";
  DROP TYPE "public"."enum_settings_export_info_incoterms";`)
}
