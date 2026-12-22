import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_heading_font" AS ENUM('Inter', 'Poppins', 'Playfair Display', 'DM Serif Display', 'Space Grotesk', 'Montserrat', 'Lora');
  CREATE TYPE "public"."enum_site_settings_body_font" AS ENUM('Inter', 'Poppins', 'Open Sans', 'Lato', 'Source Sans 3', 'Nunito');
  CREATE TYPE "public"."enum_site_settings_radius" AS ENUM('0', '6', '12', '24');
  CREATE TYPE "public"."enum_site_settings_header_style" AS ENUM('light', 'dark', 'brand');
  ALTER TABLE "site_settings" ADD COLUMN "brand_color" varchar DEFAULT '#4f46e5';
  ALTER TABLE "site_settings" ADD COLUMN "text_color" varchar DEFAULT '#111827';
  ALTER TABLE "site_settings" ADD COLUMN "soft_color" varchar DEFAULT '#f5f6fa';
  ALTER TABLE "site_settings" ADD COLUMN "heading_font" "enum_site_settings_heading_font" DEFAULT 'Inter';
  ALTER TABLE "site_settings" ADD COLUMN "body_font" "enum_site_settings_body_font" DEFAULT 'Inter';
  ALTER TABLE "site_settings" ADD COLUMN "radius" "enum_site_settings_radius" DEFAULT '12';
  ALTER TABLE "site_settings" ADD COLUMN "header_style" "enum_site_settings_header_style" DEFAULT 'light';
  ALTER TABLE "site_settings" ADD COLUMN "footer_text" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "brand_color";
  ALTER TABLE "site_settings" DROP COLUMN "text_color";
  ALTER TABLE "site_settings" DROP COLUMN "soft_color";
  ALTER TABLE "site_settings" DROP COLUMN "heading_font";
  ALTER TABLE "site_settings" DROP COLUMN "body_font";
  ALTER TABLE "site_settings" DROP COLUMN "radius";
  ALTER TABLE "site_settings" DROP COLUMN "header_style";
  ALTER TABLE "site_settings" DROP COLUMN "footer_text";
  DROP TYPE "public"."enum_site_settings_heading_font";
  DROP TYPE "public"."enum_site_settings_body_font";
  DROP TYPE "public"."enum_site_settings_radius";
  DROP TYPE "public"."enum_site_settings_header_style";`)
}
