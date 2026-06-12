import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

/** AEO: faq items tables + seo_aeo_summary on localized SEO fields only */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "services_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar
    );

    CREATE TABLE IF NOT EXISTS "_services_v_version_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar,
      "_uuid" varchar
    );

    CREATE TABLE IF NOT EXISTS "doctors_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar
    );

    CREATE TABLE IF NOT EXISTS "departments_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar
    );

    CREATE TABLE IF NOT EXISTS "blog_posts_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar
    );

    CREATE TABLE IF NOT EXISTS "_blog_posts_v_version_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar,
      "_uuid" varchar
    );

    CREATE TABLE IF NOT EXISTS "pages_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar
    );

    CREATE TABLE IF NOT EXISTS "_pages_v_version_seo_faq_items" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "_locale" "_locales" NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "question" varchar,
      "answer" varchar,
      "_uuid" varchar
    );

    ALTER TABLE "services_locales" ADD COLUMN IF NOT EXISTS "seo_aeo_summary" varchar;
    ALTER TABLE "_services_v_locales" ADD COLUMN IF NOT EXISTS "version_seo_aeo_summary" varchar;
    ALTER TABLE "doctors_locales" ADD COLUMN IF NOT EXISTS "seo_aeo_summary" varchar;
    ALTER TABLE "departments_locales" ADD COLUMN IF NOT EXISTS "seo_aeo_summary" varchar;
    ALTER TABLE "blog_posts_locales" ADD COLUMN IF NOT EXISTS "seo_aeo_summary" varchar;
    ALTER TABLE "_blog_posts_v_locales" ADD COLUMN IF NOT EXISTS "version_seo_aeo_summary" varchar;
    ALTER TABLE "pages_locales" ADD COLUMN IF NOT EXISTS "seo_aeo_summary" varchar;
    ALTER TABLE "_pages_v_locales" ADD COLUMN IF NOT EXISTS "version_seo_aeo_summary" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "services_locales" DROP COLUMN IF EXISTS "seo_aeo_summary";
    ALTER TABLE "_services_v_locales" DROP COLUMN IF EXISTS "version_seo_aeo_summary";
    ALTER TABLE "doctors_locales" DROP COLUMN IF EXISTS "seo_aeo_summary";
    ALTER TABLE "departments_locales" DROP COLUMN IF EXISTS "seo_aeo_summary";
    ALTER TABLE "blog_posts_locales" DROP COLUMN IF EXISTS "seo_aeo_summary";
    ALTER TABLE "_blog_posts_v_locales" DROP COLUMN IF EXISTS "version_seo_aeo_summary";
    ALTER TABLE "pages_locales" DROP COLUMN IF EXISTS "seo_aeo_summary";
    ALTER TABLE "_pages_v_locales" DROP COLUMN IF EXISTS "version_seo_aeo_summary";

    DROP TABLE IF EXISTS "services_seo_faq_items";
    DROP TABLE IF EXISTS "_services_v_version_seo_faq_items";
    DROP TABLE IF EXISTS "doctors_seo_faq_items";
    DROP TABLE IF EXISTS "departments_seo_faq_items";
    DROP TABLE IF EXISTS "blog_posts_seo_faq_items";
    DROP TABLE IF EXISTS "_blog_posts_v_version_seo_faq_items";
    DROP TABLE IF EXISTS "pages_seo_faq_items";
    DROP TABLE IF EXISTS "_pages_v_version_seo_faq_items";
  `);
}
