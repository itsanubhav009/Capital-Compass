import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Columns for the image sizes added in collections/Media.ts: `small` and
 * `large` WebP widths, so lib/image-loader can give each screen the width it
 * needs, and an `email` JPEG for the newsletter. `card` and `wide` already
 * have columns; only their files change, to WebP.
 */
const SIZES = ['small', 'large', 'email'] as const

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const s of SIZES) {
    await db.execute(
      sql.raw(`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_url" varchar;
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_width" numeric;
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_height" numeric;
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_mime_type" varchar;
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_filesize" numeric;
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "sizes_${s}_filename" varchar;
   CREATE INDEX IF NOT EXISTS "media_sizes_${s}_sizes_${s}_filename_idx" ON "media" USING btree ("sizes_${s}_filename");`),
    )
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const s of SIZES) {
    await db.execute(
      sql.raw(`
   DROP INDEX IF EXISTS "media_sizes_${s}_sizes_${s}_filename_idx";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_url";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_width";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_height";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_mime_type";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_filesize";
   ALTER TABLE "media" DROP COLUMN IF EXISTS "sizes_${s}_filename";`),
    )
  }
}
