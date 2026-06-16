import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "services_locales" ADD COLUMN IF NOT EXISTS "procedure_duration" varchar;
    ALTER TABLE "services_locales" ADD COLUMN IF NOT EXISTS "recovery_time" varchar;
    ALTER TABLE "services_locales" ADD COLUMN IF NOT EXISTS "candidacy" varchar;
    ALTER TABLE "_services_v_locales" ADD COLUMN IF NOT EXISTS "version_procedure_duration" varchar;
    ALTER TABLE "_services_v_locales" ADD COLUMN IF NOT EXISTS "version_recovery_time" varchar;
    ALTER TABLE "_services_v_locales" ADD COLUMN IF NOT EXISTS "version_candidacy" varchar;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "services_locales" DROP COLUMN IF EXISTS "procedure_duration";
    ALTER TABLE "services_locales" DROP COLUMN IF EXISTS "recovery_time";
    ALTER TABLE "services_locales" DROP COLUMN IF EXISTS "candidacy";
    ALTER TABLE "_services_v_locales" DROP COLUMN IF EXISTS "version_procedure_duration";
    ALTER TABLE "_services_v_locales" DROP COLUMN IF EXISTS "version_recovery_time";
    ALTER TABLE "_services_v_locales" DROP COLUMN IF EXISTS "version_candidacy";
  `);
}
