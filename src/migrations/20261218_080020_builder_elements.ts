import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_pages_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_pages_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_pages_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__pages_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_posts_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_posts_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_posts_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_posts_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_posts_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_posts_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_posts_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_posts_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_posts_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum_posts_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum_posts_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_posts_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_posts_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__posts_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__posts_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__posts_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum__posts_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__posts_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_guides_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_guides_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_guides_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_guides_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_guides_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_guides_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_guides_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_guides_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_guides_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_guides_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum_guides_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum_guides_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_guides_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_guides_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__guides_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__guides_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__guides_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__guides_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__guides_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__guides_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__guides_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__guides_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__guides_v_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum__guides_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum__guides_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__guides_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__guides_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_cases_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_cases_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_cases_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_cases_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_cases_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_cases_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_cases_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_cases_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_cases_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_cases_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum_cases_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum_cases_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_cases_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_cases_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__cases_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__cases_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__cases_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__cases_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__cases_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__cases_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__cases_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__cases_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__cases_v_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum__cases_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum__cases_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__cases_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__cases_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_updates_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_updates_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_updates_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_updates_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_updates_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_updates_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_updates_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_updates_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_updates_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_updates_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum_updates_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum_updates_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_updates_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_updates_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__updates_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__updates_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__updates_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__updates_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__updates_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__updates_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__updates_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__updates_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__updates_v_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum__updates_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum__updates_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__updates_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__updates_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum_reviews_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_reviews_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum_reviews_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_reviews_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum_reviews_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_reviews_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_reviews_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_reviews_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_reviews_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum_reviews_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum_reviews_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum_reviews_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_reviews_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_heading_level" AS ENUM('h2', 'h3', 'h4');
  CREATE TYPE "public"."enum__reviews_v_blocks_heading_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_heading_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_button_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_button_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__reviews_v_blocks_button_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_button_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_quote_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_quote_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_spacer_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_spacer_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_divider_look" AS ENUM('line', 'dots');
  CREATE TYPE "public"."enum__reviews_v_blocks_divider_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_divider_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_gallery_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__reviews_v_blocks_gallery_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_gallery_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_video_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_video_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_columns_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_columns_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_hero_buttons_style" AS ENUM('primary', 'secondary');
  CREATE TYPE "public"."enum__reviews_v_blocks_hero_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__reviews_v_blocks_hero_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_hero_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__reviews_v_blocks_rich_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_rich_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_text_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_text_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_text_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_image_text_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__reviews_v_blocks_feature_grid_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_feature_grid_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_steps_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_steps_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_tabs_tabs_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_tabs_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_tabs_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_faq_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_faq_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_testimonials_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_testimonials_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_pricing_plans_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_pricing_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_pricing_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_cta_cta_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__reviews_v_blocks_cta_tone" AS ENUM('dark', 'light', 'brand');
  CREATE TYPE "public"."enum__reviews_v_blocks_cta_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_cta_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_post_feed_source" AS ENUM('posts', 'guides', 'cases', 'updates', 'reviews');
  CREATE TYPE "public"."enum__reviews_v_blocks_post_feed_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_post_feed_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_contact_form_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_contact_form_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TYPE "public"."enum__reviews_v_blocks_html_style_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__reviews_v_blocks_html_style_width" AS ENUM('narrow', 'normal', 'wide', 'full');
  CREATE TABLE "pages_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_pages_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_heading_style_align",
  	"style_width" "enum_pages_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_text_style_align",
  	"style_width" "enum_pages_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_image_style_align",
  	"style_width" "enum_pages_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_pages_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_button_style_align",
  	"style_width" "enum_pages_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_quote_style_align",
  	"style_width" "enum_pages_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_spacer_style_align",
  	"style_width" "enum_pages_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_pages_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_divider_style_align",
  	"style_width" "enum_pages_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_pages_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_gallery_style_align",
  	"style_width" "enum_pages_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_video_style_align",
  	"style_width" "enum_pages_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_pages_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_pages_blocks_columns_style_align",
  	"style_width" "enum_pages_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__pages_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_heading_style_align",
  	"style_width" "enum__pages_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_text_style_align",
  	"style_width" "enum__pages_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_image_style_align",
  	"style_width" "enum__pages_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__pages_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_button_style_align",
  	"style_width" "enum__pages_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_quote_style_align",
  	"style_width" "enum__pages_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_spacer_style_align",
  	"style_width" "enum__pages_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__pages_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_divider_style_align",
  	"style_width" "enum__pages_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__pages_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_gallery_style_align",
  	"style_width" "enum__pages_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_video_style_align",
  	"style_width" "enum__pages_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__pages_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__pages_v_blocks_columns_style_align",
  	"style_width" "enum__pages_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_posts_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_heading_style_align",
  	"style_width" "enum_posts_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_text_style_align",
  	"style_width" "enum_posts_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_image_style_align",
  	"style_width" "enum_posts_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_posts_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_button_style_align",
  	"style_width" "enum_posts_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_quote_style_align",
  	"style_width" "enum_posts_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_spacer_style_align",
  	"style_width" "enum_posts_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_posts_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_divider_style_align",
  	"style_width" "enum_posts_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_posts_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_gallery_style_align",
  	"style_width" "enum_posts_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_video_style_align",
  	"style_width" "enum_posts_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_posts_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_columns_style_align",
  	"style_width" "enum_posts_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_posts_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum_posts_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_hero_style_align",
  	"style_width" "enum_posts_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_posts_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_rich_text_style_align",
  	"style_width" "enum_posts_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "posts_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum_posts_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum_posts_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_image_text_style_align",
  	"style_width" "enum_posts_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "posts_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum_posts_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_feature_grid_style_align",
  	"style_width" "enum_posts_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_steps_style_align",
  	"style_width" "enum_posts_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum_posts_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "posts_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_tabs_style_align",
  	"style_width" "enum_posts_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "posts_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_faq_style_align",
  	"style_width" "enum_posts_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_testimonials_style_align",
  	"style_width" "enum_posts_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "posts_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum_posts_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "posts_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_pricing_style_align",
  	"style_width" "enum_posts_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum_posts_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum_posts_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_cta_style_align",
  	"style_width" "enum_posts_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_posts_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_post_feed_style_align",
  	"style_width" "enum_posts_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "posts_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_contact_form_style_align",
  	"style_width" "enum_posts_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_posts_blocks_html_style_align",
  	"style_width" "enum_posts_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__posts_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_heading_style_align",
  	"style_width" "enum__posts_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_text_style_align",
  	"style_width" "enum__posts_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_image_style_align",
  	"style_width" "enum__posts_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__posts_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_button_style_align",
  	"style_width" "enum__posts_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_quote_style_align",
  	"style_width" "enum__posts_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_spacer_style_align",
  	"style_width" "enum__posts_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__posts_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_divider_style_align",
  	"style_width" "enum__posts_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__posts_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_gallery_style_align",
  	"style_width" "enum__posts_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_video_style_align",
  	"style_width" "enum__posts_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__posts_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_columns_style_align",
  	"style_width" "enum__posts_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__posts_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum__posts_v_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_hero_style_align",
  	"style_width" "enum__posts_v_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__posts_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_rich_text_style_align",
  	"style_width" "enum__posts_v_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum__posts_v_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum__posts_v_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_image_text_style_align",
  	"style_width" "enum__posts_v_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum__posts_v_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_feature_grid_style_align",
  	"style_width" "enum__posts_v_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_steps_style_align",
  	"style_width" "enum__posts_v_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum__posts_v_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_tabs_style_align",
  	"style_width" "enum__posts_v_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_faq_style_align",
  	"style_width" "enum__posts_v_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_testimonials_style_align",
  	"style_width" "enum__posts_v_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum__posts_v_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_pricing_style_align",
  	"style_width" "enum__posts_v_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum__posts_v_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum__posts_v_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_cta_style_align",
  	"style_width" "enum__posts_v_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__posts_v_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_post_feed_style_align",
  	"style_width" "enum__posts_v_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_contact_form_style_align",
  	"style_width" "enum__posts_v_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__posts_v_blocks_html_style_align",
  	"style_width" "enum__posts_v_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_guides_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_heading_style_align",
  	"style_width" "enum_guides_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_text_style_align",
  	"style_width" "enum_guides_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_image_style_align",
  	"style_width" "enum_guides_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_guides_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_guides_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "guides_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_button_style_align",
  	"style_width" "enum_guides_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_quote_style_align",
  	"style_width" "enum_guides_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_spacer_style_align",
  	"style_width" "enum_guides_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_guides_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_divider_style_align",
  	"style_width" "enum_guides_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "guides_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_guides_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_gallery_style_align",
  	"style_width" "enum_guides_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_video_style_align",
  	"style_width" "enum_guides_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_guides_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "guides_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_columns_style_align",
  	"style_width" "enum_guides_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_guides_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_guides_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "guides_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum_guides_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_hero_style_align",
  	"style_width" "enum_guides_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_guides_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_rich_text_style_align",
  	"style_width" "enum_guides_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "guides_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum_guides_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum_guides_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_image_text_style_align",
  	"style_width" "enum_guides_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "guides_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum_guides_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_feature_grid_style_align",
  	"style_width" "enum_guides_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "guides_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_steps_style_align",
  	"style_width" "enum_guides_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum_guides_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "guides_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_tabs_style_align",
  	"style_width" "enum_guides_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "guides_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_faq_style_align",
  	"style_width" "enum_guides_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "guides_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_testimonials_style_align",
  	"style_width" "enum_guides_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "guides_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum_guides_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "guides_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_pricing_style_align",
  	"style_width" "enum_guides_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum_guides_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum_guides_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_cta_style_align",
  	"style_width" "enum_guides_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_guides_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_post_feed_style_align",
  	"style_width" "enum_guides_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "guides_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_contact_form_style_align",
  	"style_width" "enum_guides_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_guides_blocks_html_style_align",
  	"style_width" "enum_guides_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "guides_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_guides_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__guides_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_heading_style_align",
  	"style_width" "enum__guides_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_text_style_align",
  	"style_width" "enum__guides_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_image_style_align",
  	"style_width" "enum__guides_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__guides_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__guides_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_button_style_align",
  	"style_width" "enum__guides_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_quote_style_align",
  	"style_width" "enum__guides_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_spacer_style_align",
  	"style_width" "enum__guides_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__guides_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_divider_style_align",
  	"style_width" "enum__guides_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__guides_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_gallery_style_align",
  	"style_width" "enum__guides_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_video_style_align",
  	"style_width" "enum__guides_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__guides_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_columns_style_align",
  	"style_width" "enum__guides_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__guides_v_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__guides_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum__guides_v_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_hero_style_align",
  	"style_width" "enum__guides_v_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__guides_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_rich_text_style_align",
  	"style_width" "enum__guides_v_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum__guides_v_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum__guides_v_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_image_text_style_align",
  	"style_width" "enum__guides_v_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum__guides_v_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_feature_grid_style_align",
  	"style_width" "enum__guides_v_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_steps_style_align",
  	"style_width" "enum__guides_v_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum__guides_v_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_tabs_style_align",
  	"style_width" "enum__guides_v_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_faq_style_align",
  	"style_width" "enum__guides_v_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_testimonials_style_align",
  	"style_width" "enum__guides_v_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum__guides_v_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_pricing_style_align",
  	"style_width" "enum__guides_v_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum__guides_v_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum__guides_v_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_cta_style_align",
  	"style_width" "enum__guides_v_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__guides_v_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_post_feed_style_align",
  	"style_width" "enum__guides_v_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_contact_form_style_align",
  	"style_width" "enum__guides_v_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__guides_v_blocks_html_style_align",
  	"style_width" "enum__guides_v_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_guides_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "cases_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_cases_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_heading_style_align",
  	"style_width" "enum_cases_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_text_style_align",
  	"style_width" "enum_cases_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_image_style_align",
  	"style_width" "enum_cases_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_cases_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_cases_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "cases_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_button_style_align",
  	"style_width" "enum_cases_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_quote_style_align",
  	"style_width" "enum_cases_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_spacer_style_align",
  	"style_width" "enum_cases_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_cases_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_divider_style_align",
  	"style_width" "enum_cases_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "cases_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_cases_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_gallery_style_align",
  	"style_width" "enum_cases_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_video_style_align",
  	"style_width" "enum_cases_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_cases_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "cases_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_columns_style_align",
  	"style_width" "enum_cases_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_cases_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_cases_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "cases_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum_cases_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_hero_style_align",
  	"style_width" "enum_cases_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_cases_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_rich_text_style_align",
  	"style_width" "enum_cases_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cases_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum_cases_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum_cases_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_image_text_style_align",
  	"style_width" "enum_cases_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "cases_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum_cases_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_feature_grid_style_align",
  	"style_width" "enum_cases_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "cases_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_steps_style_align",
  	"style_width" "enum_cases_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum_cases_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "cases_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_tabs_style_align",
  	"style_width" "enum_cases_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "cases_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_faq_style_align",
  	"style_width" "enum_cases_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "cases_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_testimonials_style_align",
  	"style_width" "enum_cases_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cases_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum_cases_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "cases_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_pricing_style_align",
  	"style_width" "enum_cases_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum_cases_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum_cases_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_cta_style_align",
  	"style_width" "enum_cases_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_cases_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_post_feed_style_align",
  	"style_width" "enum_cases_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "cases_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_contact_form_style_align",
  	"style_width" "enum_cases_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_cases_blocks_html_style_align",
  	"style_width" "enum_cases_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cases_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_cases_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__cases_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_heading_style_align",
  	"style_width" "enum__cases_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_text_style_align",
  	"style_width" "enum__cases_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_image_style_align",
  	"style_width" "enum__cases_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__cases_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__cases_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_button_style_align",
  	"style_width" "enum__cases_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_quote_style_align",
  	"style_width" "enum__cases_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_spacer_style_align",
  	"style_width" "enum__cases_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__cases_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_divider_style_align",
  	"style_width" "enum__cases_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__cases_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_gallery_style_align",
  	"style_width" "enum__cases_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_video_style_align",
  	"style_width" "enum__cases_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__cases_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_columns_style_align",
  	"style_width" "enum__cases_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__cases_v_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__cases_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum__cases_v_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_hero_style_align",
  	"style_width" "enum__cases_v_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__cases_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_rich_text_style_align",
  	"style_width" "enum__cases_v_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum__cases_v_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum__cases_v_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_image_text_style_align",
  	"style_width" "enum__cases_v_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum__cases_v_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_feature_grid_style_align",
  	"style_width" "enum__cases_v_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_steps_style_align",
  	"style_width" "enum__cases_v_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum__cases_v_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_tabs_style_align",
  	"style_width" "enum__cases_v_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_faq_style_align",
  	"style_width" "enum__cases_v_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_testimonials_style_align",
  	"style_width" "enum__cases_v_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum__cases_v_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_pricing_style_align",
  	"style_width" "enum__cases_v_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum__cases_v_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum__cases_v_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_cta_style_align",
  	"style_width" "enum__cases_v_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__cases_v_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_post_feed_style_align",
  	"style_width" "enum__cases_v_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_contact_form_style_align",
  	"style_width" "enum__cases_v_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__cases_v_blocks_html_style_align",
  	"style_width" "enum__cases_v_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cases_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "updates_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_updates_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_heading_style_align",
  	"style_width" "enum_updates_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_text_style_align",
  	"style_width" "enum_updates_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_image_style_align",
  	"style_width" "enum_updates_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_updates_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_updates_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "updates_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_button_style_align",
  	"style_width" "enum_updates_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_quote_style_align",
  	"style_width" "enum_updates_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_spacer_style_align",
  	"style_width" "enum_updates_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_updates_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_divider_style_align",
  	"style_width" "enum_updates_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "updates_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_updates_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_gallery_style_align",
  	"style_width" "enum_updates_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_video_style_align",
  	"style_width" "enum_updates_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_updates_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "updates_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_columns_style_align",
  	"style_width" "enum_updates_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_updates_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_updates_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "updates_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum_updates_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_hero_style_align",
  	"style_width" "enum_updates_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_updates_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_rich_text_style_align",
  	"style_width" "enum_updates_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "updates_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum_updates_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum_updates_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_image_text_style_align",
  	"style_width" "enum_updates_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "updates_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum_updates_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_feature_grid_style_align",
  	"style_width" "enum_updates_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "updates_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_steps_style_align",
  	"style_width" "enum_updates_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum_updates_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "updates_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_tabs_style_align",
  	"style_width" "enum_updates_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "updates_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_faq_style_align",
  	"style_width" "enum_updates_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "updates_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_testimonials_style_align",
  	"style_width" "enum_updates_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "updates_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum_updates_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "updates_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_pricing_style_align",
  	"style_width" "enum_updates_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum_updates_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum_updates_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_cta_style_align",
  	"style_width" "enum_updates_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_updates_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_post_feed_style_align",
  	"style_width" "enum_updates_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "updates_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_contact_form_style_align",
  	"style_width" "enum_updates_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_updates_blocks_html_style_align",
  	"style_width" "enum_updates_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "updates_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_updates_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__updates_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_heading_style_align",
  	"style_width" "enum__updates_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_text_style_align",
  	"style_width" "enum__updates_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_image_style_align",
  	"style_width" "enum__updates_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__updates_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__updates_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_button_style_align",
  	"style_width" "enum__updates_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_quote_style_align",
  	"style_width" "enum__updates_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_spacer_style_align",
  	"style_width" "enum__updates_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__updates_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_divider_style_align",
  	"style_width" "enum__updates_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__updates_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_gallery_style_align",
  	"style_width" "enum__updates_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_video_style_align",
  	"style_width" "enum__updates_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__updates_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_columns_style_align",
  	"style_width" "enum__updates_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__updates_v_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__updates_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum__updates_v_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_hero_style_align",
  	"style_width" "enum__updates_v_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__updates_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_rich_text_style_align",
  	"style_width" "enum__updates_v_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum__updates_v_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum__updates_v_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_image_text_style_align",
  	"style_width" "enum__updates_v_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum__updates_v_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_feature_grid_style_align",
  	"style_width" "enum__updates_v_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_steps_style_align",
  	"style_width" "enum__updates_v_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum__updates_v_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_tabs_style_align",
  	"style_width" "enum__updates_v_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_faq_style_align",
  	"style_width" "enum__updates_v_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_testimonials_style_align",
  	"style_width" "enum__updates_v_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum__updates_v_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_pricing_style_align",
  	"style_width" "enum__updates_v_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum__updates_v_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum__updates_v_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_cta_style_align",
  	"style_width" "enum__updates_v_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__updates_v_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_post_feed_style_align",
  	"style_width" "enum__updates_v_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_contact_form_style_align",
  	"style_width" "enum__updates_v_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__updates_v_blocks_html_style_align",
  	"style_width" "enum__updates_v_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_updates_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "reviews_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum_reviews_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_heading_style_align",
  	"style_width" "enum_reviews_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_text_style_align",
  	"style_width" "enum_reviews_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_image_style_align",
  	"style_width" "enum_reviews_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_reviews_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_reviews_blocks_button_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "reviews_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_button_style_align",
  	"style_width" "enum_reviews_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_quote_style_align",
  	"style_width" "enum_reviews_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_spacer_style_align",
  	"style_width" "enum_reviews_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"look" "enum_reviews_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_divider_style_align",
  	"style_width" "enum_reviews_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "reviews_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_reviews_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_gallery_style_align",
  	"style_width" "enum_reviews_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_video_style_align",
  	"style_width" "enum_reviews_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_reviews_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "reviews_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_columns_style_align",
  	"style_width" "enum_reviews_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_reviews_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum_reviews_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "reviews_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum_reviews_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_hero_style_align",
  	"style_width" "enum_reviews_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_reviews_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_rich_text_style_align",
  	"style_width" "enum_reviews_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "reviews_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum_reviews_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum_reviews_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_image_text_style_align",
  	"style_width" "enum_reviews_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar
  );
  
  CREATE TABLE "reviews_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum_reviews_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_feature_grid_style_align",
  	"style_width" "enum_reviews_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "reviews_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_steps_style_align",
  	"style_width" "enum_reviews_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum_reviews_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "reviews_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_tabs_style_align",
  	"style_width" "enum_reviews_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "reviews_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_faq_style_align",
  	"style_width" "enum_reviews_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "reviews_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_testimonials_style_align",
  	"style_width" "enum_reviews_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "reviews_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum_reviews_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar
  );
  
  CREATE TABLE "reviews_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_pricing_style_align",
  	"style_width" "enum_reviews_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum_reviews_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum_reviews_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_cta_style_align",
  	"style_width" "enum_reviews_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum_reviews_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_post_feed_style_align",
  	"style_width" "enum_reviews_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "reviews_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_contact_form_style_align",
  	"style_width" "enum_reviews_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum_reviews_blocks_html_style_align",
  	"style_width" "enum_reviews_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "reviews_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_reviews_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"level" "enum__reviews_v_blocks_heading_level" DEFAULT 'h2',
  	"subtext" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_heading_style_align",
  	"style_width" "enum__reviews_v_blocks_heading_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_text_style_align",
  	"style_width" "enum__reviews_v_blocks_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"href" varchar,
  	"rounded" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_image_style_align",
  	"style_width" "enum__reviews_v_blocks_image_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_button_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__reviews_v_blocks_button_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__reviews_v_blocks_button_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_button" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_button_style_align",
  	"style_width" "enum__reviews_v_blocks_button_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"cite" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_quote_style_align",
  	"style_width" "enum__reviews_v_blocks_quote_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height" numeric DEFAULT 48,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_spacer_style_align",
  	"style_width" "enum__reviews_v_blocks_spacer_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"look" "enum__reviews_v_blocks_divider_look" DEFAULT 'line',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_divider_style_align",
  	"style_width" "enum__reviews_v_blocks_divider_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__reviews_v_blocks_gallery_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_gallery_style_align",
  	"style_width" "enum__reviews_v_blocks_gallery_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"caption" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_video_style_align",
  	"style_width" "enum__reviews_v_blocks_video_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__reviews_v_blocks_columns_columns_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_columns_style_align",
  	"style_width" "enum__reviews_v_blocks_columns_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__reviews_v_blocks_hero_buttons_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"style" "enum__reviews_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"align" "enum__reviews_v_blocks_hero_align" DEFAULT 'left',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_hero_style_align",
  	"style_width" "enum__reviews_v_blocks_hero_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__reviews_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_rich_text_style_align",
  	"style_width" "enum__reviews_v_blocks_rich_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"image_position" "enum__reviews_v_blocks_image_text_image_position" DEFAULT 'right',
  	"cta_type" "enum__reviews_v_blocks_image_text_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_image_text_style_align",
  	"style_width" "enum__reviews_v_blocks_image_text_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"columns" "enum__reviews_v_blocks_feature_grid_columns" DEFAULT '3',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_feature_grid_style_align",
  	"style_width" "enum__reviews_v_blocks_feature_grid_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_steps_style_align",
  	"style_width" "enum__reviews_v_blocks_steps_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"content" varchar,
  	"image_id" integer,
  	"cta_type" "enum__reviews_v_blocks_tabs_tabs_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_tabs_style_align",
  	"style_width" "enum__reviews_v_blocks_tabs_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently asked questions',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_faq_style_align",
  	"style_width" "enum__reviews_v_blocks_faq_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_testimonials_style_align",
  	"style_width" "enum__reviews_v_blocks_testimonials_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"price" varchar,
  	"period" varchar DEFAULT '/month',
  	"description" varchar,
  	"highlighted" boolean,
  	"cta_type" "enum__reviews_v_blocks_pricing_plans_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_pricing_style_align",
  	"style_width" "enum__reviews_v_blocks_pricing_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"cta_type" "enum__reviews_v_blocks_cta_cta_type" DEFAULT 'custom',
  	"cta_new_tab" boolean,
  	"cta_url" varchar,
  	"cta_label" varchar,
  	"tone" "enum__reviews_v_blocks_cta_tone" DEFAULT 'dark',
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_cta_style_align",
  	"style_width" "enum__reviews_v_blocks_cta_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_post_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" "enum__reviews_v_blocks_post_feed_source" DEFAULT 'posts',
  	"limit" numeric DEFAULT 9,
  	"category_id" integer,
  	"paginate" boolean DEFAULT true,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_post_feed_style_align",
  	"style_width" "enum__reviews_v_blocks_post_feed_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_contact_form_style_align",
  	"style_width" "enum__reviews_v_blocks_contact_form_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_blocks_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"html" varchar,
  	"css" varchar,
  	"style_padding_top" numeric,
  	"style_padding_bottom" numeric,
  	"style_background" varchar,
  	"style_text_color" varchar,
  	"style_align" "enum__reviews_v_blocks_html_style_align",
  	"style_width" "enum__reviews_v_blocks_html_style_width",
  	"style_hide_mobile" boolean,
  	"style_hide_desktop" boolean,
  	"style_css_class" varchar,
  	"style_anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_reviews_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"guides_id" integer,
  	"cases_id" integer,
  	"updates_id" integer,
  	"reviews_id" integer,
  	"categories_id" integer
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_align" "enum_pages_blocks_hero_style_align";
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_width" "enum_pages_blocks_hero_style_width";
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_align" "enum_pages_blocks_rich_text_style_align";
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_width" "enum_pages_blocks_rich_text_style_width";
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_rich_text" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_align" "enum_pages_blocks_image_text_style_align";
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_width" "enum_pages_blocks_image_text_style_width";
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_align" "enum_pages_blocks_feature_grid_style_align";
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_width" "enum_pages_blocks_feature_grid_style_width";
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_feature_grid" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_align" "enum_pages_blocks_steps_style_align";
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_width" "enum_pages_blocks_steps_style_width";
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_steps" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_align" "enum_pages_blocks_tabs_style_align";
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_width" "enum_pages_blocks_tabs_style_width";
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_tabs" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_align" "enum_pages_blocks_faq_style_align";
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_width" "enum_pages_blocks_faq_style_width";
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_faq" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_align" "enum_pages_blocks_testimonials_style_align";
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_width" "enum_pages_blocks_testimonials_style_width";
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_testimonials" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_align" "enum_pages_blocks_pricing_style_align";
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_width" "enum_pages_blocks_pricing_style_width";
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_pricing" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_align" "enum_pages_blocks_cta_style_align";
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_width" "enum_pages_blocks_cta_style_width";
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_align" "enum_pages_blocks_post_feed_style_align";
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_width" "enum_pages_blocks_post_feed_style_width";
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_post_feed" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_align" "enum_pages_blocks_contact_form_style_align";
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_width" "enum_pages_blocks_contact_form_style_width";
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_contact_form" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_background" varchar;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_align" "enum_pages_blocks_html_style_align";
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_width" "enum_pages_blocks_html_style_width";
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "pages_blocks_html" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_align" "enum__pages_v_blocks_hero_style_align";
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_width" "enum__pages_v_blocks_hero_style_width";
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_align" "enum__pages_v_blocks_rich_text_style_align";
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_width" "enum__pages_v_blocks_rich_text_style_width";
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_align" "enum__pages_v_blocks_image_text_style_align";
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_width" "enum__pages_v_blocks_image_text_style_width";
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_align" "enum__pages_v_blocks_feature_grid_style_align";
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_width" "enum__pages_v_blocks_feature_grid_style_width";
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_align" "enum__pages_v_blocks_steps_style_align";
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_width" "enum__pages_v_blocks_steps_style_width";
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_steps" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_align" "enum__pages_v_blocks_tabs_style_align";
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_width" "enum__pages_v_blocks_tabs_style_width";
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_tabs" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_align" "enum__pages_v_blocks_faq_style_align";
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_width" "enum__pages_v_blocks_faq_style_width";
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_faq" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_align" "enum__pages_v_blocks_testimonials_style_align";
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_width" "enum__pages_v_blocks_testimonials_style_width";
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_align" "enum__pages_v_blocks_pricing_style_align";
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_width" "enum__pages_v_blocks_pricing_style_width";
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_pricing" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_align" "enum__pages_v_blocks_cta_style_align";
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_width" "enum__pages_v_blocks_cta_style_width";
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_cta" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_align" "enum__pages_v_blocks_post_feed_style_align";
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_width" "enum__pages_v_blocks_post_feed_style_width";
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_post_feed" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_align" "enum__pages_v_blocks_contact_form_style_align";
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_width" "enum__pages_v_blocks_contact_form_style_width";
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_padding_top" numeric;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_padding_bottom" numeric;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_background" varchar;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_text_color" varchar;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_align" "enum__pages_v_blocks_html_style_align";
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_width" "enum__pages_v_blocks_html_style_width";
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_hide_mobile" boolean;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_hide_desktop" boolean;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_css_class" varchar;
  ALTER TABLE "_pages_v_blocks_html" ADD COLUMN "style_anchor" varchar;
  ALTER TABLE "posts_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "cases_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "updates_id" integer;
  ALTER TABLE "posts_rels" ADD COLUMN "reviews_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "cases_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "updates_id" integer;
  ALTER TABLE "_posts_v_rels" ADD COLUMN "reviews_id" integer;
  ALTER TABLE "ai_settings" ADD COLUMN "providers" jsonb;
  ALTER TABLE "ai_settings" ADD COLUMN "default_provider" varchar;
  ALTER TABLE "ai_settings" ADD COLUMN "hourly_limit" numeric DEFAULT 30;
  ALTER TABLE "ai_settings" ADD COLUMN "monthly_budget_usd" numeric DEFAULT 0;
  ALTER TABLE "pages_blocks_heading" ADD CONSTRAINT "pages_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text" ADD CONSTRAINT "pages_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image" ADD CONSTRAINT "pages_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image" ADD CONSTRAINT "pages_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_button_buttons" ADD CONSTRAINT "pages_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_button" ADD CONSTRAINT "pages_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote" ADD CONSTRAINT "pages_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spacer" ADD CONSTRAINT "pages_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider" ADD CONSTRAINT "pages_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_columns" ADD CONSTRAINT "pages_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_columns" ADD CONSTRAINT "pages_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns" ADD CONSTRAINT "pages_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_heading" ADD CONSTRAINT "_pages_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text" ADD CONSTRAINT "_pages_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image" ADD CONSTRAINT "_pages_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image" ADD CONSTRAINT "_pages_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_button_buttons" ADD CONSTRAINT "_pages_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_button" ADD CONSTRAINT "_pages_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote" ADD CONSTRAINT "_pages_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spacer" ADD CONSTRAINT "_pages_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider" ADD CONSTRAINT "_pages_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_columns" ADD CONSTRAINT "_pages_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_columns" ADD CONSTRAINT "_pages_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns" ADD CONSTRAINT "_pages_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading" ADD CONSTRAINT "posts_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text" ADD CONSTRAINT "posts_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_image" ADD CONSTRAINT "posts_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_image" ADD CONSTRAINT "posts_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_button_buttons" ADD CONSTRAINT "posts_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_button" ADD CONSTRAINT "posts_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_quote" ADD CONSTRAINT "posts_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_spacer" ADD CONSTRAINT "posts_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_divider" ADD CONSTRAINT "posts_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_video" ADD CONSTRAINT "posts_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns_columns" ADD CONSTRAINT "posts_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns_columns" ADD CONSTRAINT "posts_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns" ADD CONSTRAINT "posts_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero_buttons" ADD CONSTRAINT "posts_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_hero" ADD CONSTRAINT "posts_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_rich_text" ADD CONSTRAINT "posts_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_text_bullets" ADD CONSTRAINT "posts_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_text" ADD CONSTRAINT "posts_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_text" ADD CONSTRAINT "posts_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_grid_items" ADD CONSTRAINT "posts_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_grid_items" ADD CONSTRAINT "posts_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_feature_grid" ADD CONSTRAINT "posts_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_steps_steps" ADD CONSTRAINT "posts_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_steps_steps" ADD CONSTRAINT "posts_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_steps" ADD CONSTRAINT "posts_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_tabs_tabs" ADD CONSTRAINT "posts_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_tabs_tabs" ADD CONSTRAINT "posts_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_tabs" ADD CONSTRAINT "posts_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_items" ADD CONSTRAINT "posts_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq" ADD CONSTRAINT "posts_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_testimonials_items" ADD CONSTRAINT "posts_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_testimonials_items" ADD CONSTRAINT "posts_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_testimonials" ADD CONSTRAINT "posts_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_pricing_plans_features" ADD CONSTRAINT "posts_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_pricing_plans" ADD CONSTRAINT "posts_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_pricing" ADD CONSTRAINT "posts_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta" ADD CONSTRAINT "posts_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_post_feed" ADD CONSTRAINT "posts_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_post_feed" ADD CONSTRAINT "posts_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_form_details" ADD CONSTRAINT "posts_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_form" ADD CONSTRAINT "posts_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_contact_form" ADD CONSTRAINT "posts_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_html" ADD CONSTRAINT "posts_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading" ADD CONSTRAINT "_posts_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text" ADD CONSTRAINT "_posts_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image" ADD CONSTRAINT "_posts_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image" ADD CONSTRAINT "_posts_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_button_buttons" ADD CONSTRAINT "_posts_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_button" ADD CONSTRAINT "_posts_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_quote" ADD CONSTRAINT "_posts_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_spacer" ADD CONSTRAINT "_posts_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_divider" ADD CONSTRAINT "_posts_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_video" ADD CONSTRAINT "_posts_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns_columns" ADD CONSTRAINT "_posts_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns_columns" ADD CONSTRAINT "_posts_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns" ADD CONSTRAINT "_posts_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero_buttons" ADD CONSTRAINT "_posts_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_hero" ADD CONSTRAINT "_posts_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_rich_text" ADD CONSTRAINT "_posts_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_text_bullets" ADD CONSTRAINT "_posts_v_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_text" ADD CONSTRAINT "_posts_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_text" ADD CONSTRAINT "_posts_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_grid_items" ADD CONSTRAINT "_posts_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_grid_items" ADD CONSTRAINT "_posts_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_feature_grid" ADD CONSTRAINT "_posts_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_steps_steps" ADD CONSTRAINT "_posts_v_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_steps_steps" ADD CONSTRAINT "_posts_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_steps" ADD CONSTRAINT "_posts_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_tabs_tabs" ADD CONSTRAINT "_posts_v_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_tabs_tabs" ADD CONSTRAINT "_posts_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_tabs" ADD CONSTRAINT "_posts_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_items" ADD CONSTRAINT "_posts_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq" ADD CONSTRAINT "_posts_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_testimonials_items" ADD CONSTRAINT "_posts_v_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_testimonials_items" ADD CONSTRAINT "_posts_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_testimonials" ADD CONSTRAINT "_posts_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_pricing_plans_features" ADD CONSTRAINT "_posts_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_pricing_plans" ADD CONSTRAINT "_posts_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_pricing" ADD CONSTRAINT "_posts_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta" ADD CONSTRAINT "_posts_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_post_feed" ADD CONSTRAINT "_posts_v_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_post_feed" ADD CONSTRAINT "_posts_v_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_form_details" ADD CONSTRAINT "_posts_v_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_form" ADD CONSTRAINT "_posts_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_contact_form" ADD CONSTRAINT "_posts_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_html" ADD CONSTRAINT "_posts_v_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_heading" ADD CONSTRAINT "guides_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_text" ADD CONSTRAINT "guides_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_image" ADD CONSTRAINT "guides_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_image" ADD CONSTRAINT "guides_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_button_buttons" ADD CONSTRAINT "guides_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_button" ADD CONSTRAINT "guides_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_quote" ADD CONSTRAINT "guides_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_spacer" ADD CONSTRAINT "guides_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_divider" ADD CONSTRAINT "guides_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_gallery_images" ADD CONSTRAINT "guides_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_gallery_images" ADD CONSTRAINT "guides_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_gallery" ADD CONSTRAINT "guides_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_video" ADD CONSTRAINT "guides_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_columns_columns" ADD CONSTRAINT "guides_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_columns_columns" ADD CONSTRAINT "guides_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_columns" ADD CONSTRAINT "guides_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_hero_buttons" ADD CONSTRAINT "guides_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_hero" ADD CONSTRAINT "guides_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_hero" ADD CONSTRAINT "guides_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_rich_text" ADD CONSTRAINT "guides_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_image_text_bullets" ADD CONSTRAINT "guides_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_image_text" ADD CONSTRAINT "guides_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_image_text" ADD CONSTRAINT "guides_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_feature_grid_items" ADD CONSTRAINT "guides_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_feature_grid_items" ADD CONSTRAINT "guides_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_feature_grid" ADD CONSTRAINT "guides_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_steps_steps" ADD CONSTRAINT "guides_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_steps_steps" ADD CONSTRAINT "guides_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_steps" ADD CONSTRAINT "guides_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_tabs_tabs" ADD CONSTRAINT "guides_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_tabs_tabs" ADD CONSTRAINT "guides_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_tabs" ADD CONSTRAINT "guides_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_faq_items" ADD CONSTRAINT "guides_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_faq" ADD CONSTRAINT "guides_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_testimonials_items" ADD CONSTRAINT "guides_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_testimonials_items" ADD CONSTRAINT "guides_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_testimonials" ADD CONSTRAINT "guides_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_pricing_plans_features" ADD CONSTRAINT "guides_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_pricing_plans" ADD CONSTRAINT "guides_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_pricing" ADD CONSTRAINT "guides_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_cta" ADD CONSTRAINT "guides_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_post_feed" ADD CONSTRAINT "guides_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_post_feed" ADD CONSTRAINT "guides_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_contact_form_details" ADD CONSTRAINT "guides_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_contact_form" ADD CONSTRAINT "guides_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_blocks_contact_form" ADD CONSTRAINT "guides_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_blocks_html" ADD CONSTRAINT "guides_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_heading" ADD CONSTRAINT "_guides_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_text" ADD CONSTRAINT "_guides_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_image" ADD CONSTRAINT "_guides_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_image" ADD CONSTRAINT "_guides_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_button_buttons" ADD CONSTRAINT "_guides_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_button" ADD CONSTRAINT "_guides_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_quote" ADD CONSTRAINT "_guides_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_spacer" ADD CONSTRAINT "_guides_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_divider" ADD CONSTRAINT "_guides_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_gallery_images" ADD CONSTRAINT "_guides_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_gallery_images" ADD CONSTRAINT "_guides_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_gallery" ADD CONSTRAINT "_guides_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_video" ADD CONSTRAINT "_guides_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_columns_columns" ADD CONSTRAINT "_guides_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_columns_columns" ADD CONSTRAINT "_guides_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_columns" ADD CONSTRAINT "_guides_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_hero_buttons" ADD CONSTRAINT "_guides_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_hero" ADD CONSTRAINT "_guides_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_hero" ADD CONSTRAINT "_guides_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_rich_text" ADD CONSTRAINT "_guides_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_image_text_bullets" ADD CONSTRAINT "_guides_v_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_image_text" ADD CONSTRAINT "_guides_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_image_text" ADD CONSTRAINT "_guides_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_feature_grid_items" ADD CONSTRAINT "_guides_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_feature_grid_items" ADD CONSTRAINT "_guides_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_feature_grid" ADD CONSTRAINT "_guides_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_steps_steps" ADD CONSTRAINT "_guides_v_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_steps_steps" ADD CONSTRAINT "_guides_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_steps" ADD CONSTRAINT "_guides_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_tabs_tabs" ADD CONSTRAINT "_guides_v_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_tabs_tabs" ADD CONSTRAINT "_guides_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_tabs" ADD CONSTRAINT "_guides_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_faq_items" ADD CONSTRAINT "_guides_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_faq" ADD CONSTRAINT "_guides_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_testimonials_items" ADD CONSTRAINT "_guides_v_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_testimonials_items" ADD CONSTRAINT "_guides_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_testimonials" ADD CONSTRAINT "_guides_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_pricing_plans_features" ADD CONSTRAINT "_guides_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_pricing_plans" ADD CONSTRAINT "_guides_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_pricing" ADD CONSTRAINT "_guides_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_cta" ADD CONSTRAINT "_guides_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_post_feed" ADD CONSTRAINT "_guides_v_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_post_feed" ADD CONSTRAINT "_guides_v_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_contact_form_details" ADD CONSTRAINT "_guides_v_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_contact_form" ADD CONSTRAINT "_guides_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_contact_form" ADD CONSTRAINT "_guides_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_blocks_html" ADD CONSTRAINT "_guides_v_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_heading" ADD CONSTRAINT "cases_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_text" ADD CONSTRAINT "cases_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_image" ADD CONSTRAINT "cases_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_image" ADD CONSTRAINT "cases_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_button_buttons" ADD CONSTRAINT "cases_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_button" ADD CONSTRAINT "cases_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_quote" ADD CONSTRAINT "cases_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_spacer" ADD CONSTRAINT "cases_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_divider" ADD CONSTRAINT "cases_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_gallery_images" ADD CONSTRAINT "cases_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_gallery_images" ADD CONSTRAINT "cases_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_gallery" ADD CONSTRAINT "cases_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_video" ADD CONSTRAINT "cases_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_columns_columns" ADD CONSTRAINT "cases_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_columns_columns" ADD CONSTRAINT "cases_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_columns" ADD CONSTRAINT "cases_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero_buttons" ADD CONSTRAINT "cases_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero" ADD CONSTRAINT "cases_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_hero" ADD CONSTRAINT "cases_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_rich_text" ADD CONSTRAINT "cases_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_image_text_bullets" ADD CONSTRAINT "cases_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_image_text" ADD CONSTRAINT "cases_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_image_text" ADD CONSTRAINT "cases_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_feature_grid_items" ADD CONSTRAINT "cases_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_feature_grid_items" ADD CONSTRAINT "cases_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_feature_grid" ADD CONSTRAINT "cases_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_steps_steps" ADD CONSTRAINT "cases_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_steps_steps" ADD CONSTRAINT "cases_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_steps" ADD CONSTRAINT "cases_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_tabs_tabs" ADD CONSTRAINT "cases_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_tabs_tabs" ADD CONSTRAINT "cases_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_tabs" ADD CONSTRAINT "cases_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_faq_items" ADD CONSTRAINT "cases_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_faq" ADD CONSTRAINT "cases_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_testimonials_items" ADD CONSTRAINT "cases_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_testimonials_items" ADD CONSTRAINT "cases_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_testimonials" ADD CONSTRAINT "cases_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_pricing_plans_features" ADD CONSTRAINT "cases_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_pricing_plans" ADD CONSTRAINT "cases_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_pricing" ADD CONSTRAINT "cases_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_cta" ADD CONSTRAINT "cases_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_post_feed" ADD CONSTRAINT "cases_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_post_feed" ADD CONSTRAINT "cases_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_contact_form_details" ADD CONSTRAINT "cases_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_contact_form" ADD CONSTRAINT "cases_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cases_blocks_contact_form" ADD CONSTRAINT "cases_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_blocks_html" ADD CONSTRAINT "cases_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cases_rels" ADD CONSTRAINT "cases_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_heading" ADD CONSTRAINT "_cases_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_text" ADD CONSTRAINT "_cases_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_image" ADD CONSTRAINT "_cases_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_image" ADD CONSTRAINT "_cases_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_button_buttons" ADD CONSTRAINT "_cases_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_button" ADD CONSTRAINT "_cases_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_quote" ADD CONSTRAINT "_cases_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_spacer" ADD CONSTRAINT "_cases_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_divider" ADD CONSTRAINT "_cases_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_gallery_images" ADD CONSTRAINT "_cases_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_gallery_images" ADD CONSTRAINT "_cases_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_gallery" ADD CONSTRAINT "_cases_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_video" ADD CONSTRAINT "_cases_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_columns_columns" ADD CONSTRAINT "_cases_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_columns_columns" ADD CONSTRAINT "_cases_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_columns" ADD CONSTRAINT "_cases_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero_buttons" ADD CONSTRAINT "_cases_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero" ADD CONSTRAINT "_cases_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_hero" ADD CONSTRAINT "_cases_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_rich_text" ADD CONSTRAINT "_cases_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_image_text_bullets" ADD CONSTRAINT "_cases_v_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_image_text" ADD CONSTRAINT "_cases_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_image_text" ADD CONSTRAINT "_cases_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_feature_grid_items" ADD CONSTRAINT "_cases_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_feature_grid_items" ADD CONSTRAINT "_cases_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_feature_grid" ADD CONSTRAINT "_cases_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_steps_steps" ADD CONSTRAINT "_cases_v_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_steps_steps" ADD CONSTRAINT "_cases_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_steps" ADD CONSTRAINT "_cases_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_tabs_tabs" ADD CONSTRAINT "_cases_v_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_tabs_tabs" ADD CONSTRAINT "_cases_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_tabs" ADD CONSTRAINT "_cases_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_faq_items" ADD CONSTRAINT "_cases_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_faq" ADD CONSTRAINT "_cases_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_testimonials_items" ADD CONSTRAINT "_cases_v_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_testimonials_items" ADD CONSTRAINT "_cases_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_testimonials" ADD CONSTRAINT "_cases_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_pricing_plans_features" ADD CONSTRAINT "_cases_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_pricing_plans" ADD CONSTRAINT "_cases_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_pricing" ADD CONSTRAINT "_cases_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_cta" ADD CONSTRAINT "_cases_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_post_feed" ADD CONSTRAINT "_cases_v_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_post_feed" ADD CONSTRAINT "_cases_v_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_contact_form_details" ADD CONSTRAINT "_cases_v_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_contact_form" ADD CONSTRAINT "_cases_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_contact_form" ADD CONSTRAINT "_cases_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_blocks_html" ADD CONSTRAINT "_cases_v_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_cases_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cases_v_rels" ADD CONSTRAINT "_cases_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_heading" ADD CONSTRAINT "updates_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_text" ADD CONSTRAINT "updates_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_image" ADD CONSTRAINT "updates_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_image" ADD CONSTRAINT "updates_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_button_buttons" ADD CONSTRAINT "updates_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_button" ADD CONSTRAINT "updates_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_quote" ADD CONSTRAINT "updates_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_spacer" ADD CONSTRAINT "updates_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_divider" ADD CONSTRAINT "updates_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_gallery_images" ADD CONSTRAINT "updates_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_gallery_images" ADD CONSTRAINT "updates_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_gallery" ADD CONSTRAINT "updates_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_video" ADD CONSTRAINT "updates_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_columns_columns" ADD CONSTRAINT "updates_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_columns_columns" ADD CONSTRAINT "updates_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_columns" ADD CONSTRAINT "updates_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_hero_buttons" ADD CONSTRAINT "updates_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_hero" ADD CONSTRAINT "updates_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_hero" ADD CONSTRAINT "updates_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_rich_text" ADD CONSTRAINT "updates_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_image_text_bullets" ADD CONSTRAINT "updates_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_image_text" ADD CONSTRAINT "updates_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_image_text" ADD CONSTRAINT "updates_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_feature_grid_items" ADD CONSTRAINT "updates_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_feature_grid_items" ADD CONSTRAINT "updates_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_feature_grid" ADD CONSTRAINT "updates_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_steps_steps" ADD CONSTRAINT "updates_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_steps_steps" ADD CONSTRAINT "updates_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_steps" ADD CONSTRAINT "updates_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_tabs_tabs" ADD CONSTRAINT "updates_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_tabs_tabs" ADD CONSTRAINT "updates_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_tabs" ADD CONSTRAINT "updates_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_faq_items" ADD CONSTRAINT "updates_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_faq" ADD CONSTRAINT "updates_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_testimonials_items" ADD CONSTRAINT "updates_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_testimonials_items" ADD CONSTRAINT "updates_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_testimonials" ADD CONSTRAINT "updates_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_pricing_plans_features" ADD CONSTRAINT "updates_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_pricing_plans" ADD CONSTRAINT "updates_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_pricing" ADD CONSTRAINT "updates_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_cta" ADD CONSTRAINT "updates_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_post_feed" ADD CONSTRAINT "updates_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_post_feed" ADD CONSTRAINT "updates_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_contact_form_details" ADD CONSTRAINT "updates_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_contact_form" ADD CONSTRAINT "updates_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "updates_blocks_contact_form" ADD CONSTRAINT "updates_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_blocks_html" ADD CONSTRAINT "updates_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updates_rels" ADD CONSTRAINT "updates_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_heading" ADD CONSTRAINT "_updates_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_text" ADD CONSTRAINT "_updates_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_image" ADD CONSTRAINT "_updates_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_image" ADD CONSTRAINT "_updates_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_button_buttons" ADD CONSTRAINT "_updates_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_button" ADD CONSTRAINT "_updates_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_quote" ADD CONSTRAINT "_updates_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_spacer" ADD CONSTRAINT "_updates_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_divider" ADD CONSTRAINT "_updates_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_gallery_images" ADD CONSTRAINT "_updates_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_gallery_images" ADD CONSTRAINT "_updates_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_gallery" ADD CONSTRAINT "_updates_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_video" ADD CONSTRAINT "_updates_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_columns_columns" ADD CONSTRAINT "_updates_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_columns_columns" ADD CONSTRAINT "_updates_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_columns" ADD CONSTRAINT "_updates_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_hero_buttons" ADD CONSTRAINT "_updates_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_hero" ADD CONSTRAINT "_updates_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_hero" ADD CONSTRAINT "_updates_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_rich_text" ADD CONSTRAINT "_updates_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_image_text_bullets" ADD CONSTRAINT "_updates_v_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_image_text" ADD CONSTRAINT "_updates_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_image_text" ADD CONSTRAINT "_updates_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_feature_grid_items" ADD CONSTRAINT "_updates_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_feature_grid_items" ADD CONSTRAINT "_updates_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_feature_grid" ADD CONSTRAINT "_updates_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_steps_steps" ADD CONSTRAINT "_updates_v_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_steps_steps" ADD CONSTRAINT "_updates_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_steps" ADD CONSTRAINT "_updates_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_tabs_tabs" ADD CONSTRAINT "_updates_v_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_tabs_tabs" ADD CONSTRAINT "_updates_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_tabs" ADD CONSTRAINT "_updates_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_faq_items" ADD CONSTRAINT "_updates_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_faq" ADD CONSTRAINT "_updates_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_testimonials_items" ADD CONSTRAINT "_updates_v_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_testimonials_items" ADD CONSTRAINT "_updates_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_testimonials" ADD CONSTRAINT "_updates_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_pricing_plans_features" ADD CONSTRAINT "_updates_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_pricing_plans" ADD CONSTRAINT "_updates_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_pricing" ADD CONSTRAINT "_updates_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_cta" ADD CONSTRAINT "_updates_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_post_feed" ADD CONSTRAINT "_updates_v_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_post_feed" ADD CONSTRAINT "_updates_v_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_contact_form_details" ADD CONSTRAINT "_updates_v_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_contact_form" ADD CONSTRAINT "_updates_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_contact_form" ADD CONSTRAINT "_updates_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_blocks_html" ADD CONSTRAINT "_updates_v_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updates_v_rels" ADD CONSTRAINT "_updates_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_heading" ADD CONSTRAINT "reviews_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_text" ADD CONSTRAINT "reviews_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_image" ADD CONSTRAINT "reviews_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_image" ADD CONSTRAINT "reviews_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_button_buttons" ADD CONSTRAINT "reviews_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_button" ADD CONSTRAINT "reviews_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_quote" ADD CONSTRAINT "reviews_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_spacer" ADD CONSTRAINT "reviews_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_divider" ADD CONSTRAINT "reviews_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_gallery_images" ADD CONSTRAINT "reviews_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_gallery_images" ADD CONSTRAINT "reviews_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_gallery" ADD CONSTRAINT "reviews_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_video" ADD CONSTRAINT "reviews_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_columns_columns" ADD CONSTRAINT "reviews_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_columns_columns" ADD CONSTRAINT "reviews_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_columns" ADD CONSTRAINT "reviews_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_hero_buttons" ADD CONSTRAINT "reviews_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_hero" ADD CONSTRAINT "reviews_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_hero" ADD CONSTRAINT "reviews_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_rich_text" ADD CONSTRAINT "reviews_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_image_text_bullets" ADD CONSTRAINT "reviews_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_image_text" ADD CONSTRAINT "reviews_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_image_text" ADD CONSTRAINT "reviews_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_feature_grid_items" ADD CONSTRAINT "reviews_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_feature_grid_items" ADD CONSTRAINT "reviews_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_feature_grid" ADD CONSTRAINT "reviews_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_steps_steps" ADD CONSTRAINT "reviews_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_steps_steps" ADD CONSTRAINT "reviews_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_steps" ADD CONSTRAINT "reviews_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_tabs_tabs" ADD CONSTRAINT "reviews_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_tabs_tabs" ADD CONSTRAINT "reviews_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_tabs" ADD CONSTRAINT "reviews_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_faq_items" ADD CONSTRAINT "reviews_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_faq" ADD CONSTRAINT "reviews_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_testimonials_items" ADD CONSTRAINT "reviews_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_testimonials_items" ADD CONSTRAINT "reviews_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_testimonials" ADD CONSTRAINT "reviews_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_pricing_plans_features" ADD CONSTRAINT "reviews_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_pricing_plans" ADD CONSTRAINT "reviews_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_pricing" ADD CONSTRAINT "reviews_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_cta" ADD CONSTRAINT "reviews_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_post_feed" ADD CONSTRAINT "reviews_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_post_feed" ADD CONSTRAINT "reviews_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_contact_form_details" ADD CONSTRAINT "reviews_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_contact_form" ADD CONSTRAINT "reviews_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews_blocks_contact_form" ADD CONSTRAINT "reviews_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_blocks_html" ADD CONSTRAINT "reviews_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reviews_rels" ADD CONSTRAINT "reviews_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_heading" ADD CONSTRAINT "_reviews_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_text" ADD CONSTRAINT "_reviews_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_image" ADD CONSTRAINT "_reviews_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_image" ADD CONSTRAINT "_reviews_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_button_buttons" ADD CONSTRAINT "_reviews_v_blocks_button_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_button"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_button" ADD CONSTRAINT "_reviews_v_blocks_button_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_quote" ADD CONSTRAINT "_reviews_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_spacer" ADD CONSTRAINT "_reviews_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_divider" ADD CONSTRAINT "_reviews_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_gallery_images" ADD CONSTRAINT "_reviews_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_gallery_images" ADD CONSTRAINT "_reviews_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_gallery" ADD CONSTRAINT "_reviews_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_video" ADD CONSTRAINT "_reviews_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_columns_columns" ADD CONSTRAINT "_reviews_v_blocks_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_columns_columns" ADD CONSTRAINT "_reviews_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_columns" ADD CONSTRAINT "_reviews_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_hero_buttons" ADD CONSTRAINT "_reviews_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_hero" ADD CONSTRAINT "_reviews_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_hero" ADD CONSTRAINT "_reviews_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_rich_text" ADD CONSTRAINT "_reviews_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_image_text_bullets" ADD CONSTRAINT "_reviews_v_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_image_text" ADD CONSTRAINT "_reviews_v_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_image_text" ADD CONSTRAINT "_reviews_v_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_feature_grid_items" ADD CONSTRAINT "_reviews_v_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_feature_grid_items" ADD CONSTRAINT "_reviews_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_feature_grid" ADD CONSTRAINT "_reviews_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_steps_steps" ADD CONSTRAINT "_reviews_v_blocks_steps_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_steps_steps" ADD CONSTRAINT "_reviews_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_steps" ADD CONSTRAINT "_reviews_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_tabs_tabs" ADD CONSTRAINT "_reviews_v_blocks_tabs_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_tabs_tabs" ADD CONSTRAINT "_reviews_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_tabs" ADD CONSTRAINT "_reviews_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_faq_items" ADD CONSTRAINT "_reviews_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_faq" ADD CONSTRAINT "_reviews_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_testimonials_items" ADD CONSTRAINT "_reviews_v_blocks_testimonials_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_testimonials_items" ADD CONSTRAINT "_reviews_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_testimonials" ADD CONSTRAINT "_reviews_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_pricing_plans_features" ADD CONSTRAINT "_reviews_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_pricing_plans" ADD CONSTRAINT "_reviews_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_pricing" ADD CONSTRAINT "_reviews_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_cta" ADD CONSTRAINT "_reviews_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_post_feed" ADD CONSTRAINT "_reviews_v_blocks_post_feed_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_post_feed" ADD CONSTRAINT "_reviews_v_blocks_post_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_contact_form_details" ADD CONSTRAINT "_reviews_v_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_contact_form" ADD CONSTRAINT "_reviews_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_contact_form" ADD CONSTRAINT "_reviews_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_blocks_html" ADD CONSTRAINT "_reviews_v_blocks_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_reviews_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reviews_v_rels" ADD CONSTRAINT "_reviews_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_heading_order_idx" ON "pages_blocks_heading" USING btree ("_order");
  CREATE INDEX "pages_blocks_heading_parent_id_idx" ON "pages_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_path_idx" ON "pages_blocks_heading" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_order_idx" ON "pages_blocks_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_parent_id_idx" ON "pages_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_path_idx" ON "pages_blocks_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_order_idx" ON "pages_blocks_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_parent_id_idx" ON "pages_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_path_idx" ON "pages_blocks_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_image_idx" ON "pages_blocks_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_button_buttons_order_idx" ON "pages_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_button_buttons_parent_id_idx" ON "pages_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_button_order_idx" ON "pages_blocks_button" USING btree ("_order");
  CREATE INDEX "pages_blocks_button_parent_id_idx" ON "pages_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_button_path_idx" ON "pages_blocks_button" USING btree ("_path");
  CREATE INDEX "pages_blocks_quote_order_idx" ON "pages_blocks_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_parent_id_idx" ON "pages_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_path_idx" ON "pages_blocks_quote" USING btree ("_path");
  CREATE INDEX "pages_blocks_spacer_order_idx" ON "pages_blocks_spacer" USING btree ("_order");
  CREATE INDEX "pages_blocks_spacer_parent_id_idx" ON "pages_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spacer_path_idx" ON "pages_blocks_spacer" USING btree ("_path");
  CREATE INDEX "pages_blocks_divider_order_idx" ON "pages_blocks_divider" USING btree ("_order");
  CREATE INDEX "pages_blocks_divider_parent_id_idx" ON "pages_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_divider_path_idx" ON "pages_blocks_divider" USING btree ("_path");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_columns_columns_order_idx" ON "pages_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_columns_parent_id_idx" ON "pages_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_columns_image_idx" ON "pages_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "pages_blocks_columns_order_idx" ON "pages_blocks_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_parent_id_idx" ON "pages_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_path_idx" ON "pages_blocks_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_heading_order_idx" ON "_pages_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_heading_parent_id_idx" ON "_pages_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_path_idx" ON "_pages_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_order_idx" ON "_pages_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_parent_id_idx" ON "_pages_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_path_idx" ON "_pages_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_order_idx" ON "_pages_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_parent_id_idx" ON "_pages_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_path_idx" ON "_pages_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_image_idx" ON "_pages_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_button_buttons_order_idx" ON "_pages_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_button_buttons_parent_id_idx" ON "_pages_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_button_order_idx" ON "_pages_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_button_parent_id_idx" ON "_pages_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_button_path_idx" ON "_pages_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quote_order_idx" ON "_pages_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_parent_id_idx" ON "_pages_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_path_idx" ON "_pages_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_spacer_order_idx" ON "_pages_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spacer_parent_id_idx" ON "_pages_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spacer_path_idx" ON "_pages_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_divider_order_idx" ON "_pages_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_divider_parent_id_idx" ON "_pages_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_divider_path_idx" ON "_pages_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_columns_columns_order_idx" ON "_pages_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_columns_parent_id_idx" ON "_pages_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_columns_image_idx" ON "_pages_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_columns_order_idx" ON "_pages_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_parent_id_idx" ON "_pages_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_path_idx" ON "_pages_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "posts_blocks_heading_order_idx" ON "posts_blocks_heading" USING btree ("_order");
  CREATE INDEX "posts_blocks_heading_parent_id_idx" ON "posts_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_heading_path_idx" ON "posts_blocks_heading" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_order_idx" ON "posts_blocks_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_parent_id_idx" ON "posts_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_path_idx" ON "posts_blocks_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_order_idx" ON "posts_blocks_image" USING btree ("_order");
  CREATE INDEX "posts_blocks_image_parent_id_idx" ON "posts_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_image_path_idx" ON "posts_blocks_image" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_image_idx" ON "posts_blocks_image" USING btree ("image_id");
  CREATE INDEX "posts_blocks_button_buttons_order_idx" ON "posts_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "posts_blocks_button_buttons_parent_id_idx" ON "posts_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_button_order_idx" ON "posts_blocks_button" USING btree ("_order");
  CREATE INDEX "posts_blocks_button_parent_id_idx" ON "posts_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_button_path_idx" ON "posts_blocks_button" USING btree ("_path");
  CREATE INDEX "posts_blocks_quote_order_idx" ON "posts_blocks_quote" USING btree ("_order");
  CREATE INDEX "posts_blocks_quote_parent_id_idx" ON "posts_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_quote_path_idx" ON "posts_blocks_quote" USING btree ("_path");
  CREATE INDEX "posts_blocks_spacer_order_idx" ON "posts_blocks_spacer" USING btree ("_order");
  CREATE INDEX "posts_blocks_spacer_parent_id_idx" ON "posts_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_spacer_path_idx" ON "posts_blocks_spacer" USING btree ("_path");
  CREATE INDEX "posts_blocks_divider_order_idx" ON "posts_blocks_divider" USING btree ("_order");
  CREATE INDEX "posts_blocks_divider_parent_id_idx" ON "posts_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_divider_path_idx" ON "posts_blocks_divider" USING btree ("_path");
  CREATE INDEX "posts_blocks_gallery_images_order_idx" ON "posts_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_images_parent_id_idx" ON "posts_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_images_image_idx" ON "posts_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "posts_blocks_video_order_idx" ON "posts_blocks_video" USING btree ("_order");
  CREATE INDEX "posts_blocks_video_parent_id_idx" ON "posts_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_video_path_idx" ON "posts_blocks_video" USING btree ("_path");
  CREATE INDEX "posts_blocks_columns_columns_order_idx" ON "posts_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "posts_blocks_columns_columns_parent_id_idx" ON "posts_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_columns_columns_image_idx" ON "posts_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "posts_blocks_columns_order_idx" ON "posts_blocks_columns" USING btree ("_order");
  CREATE INDEX "posts_blocks_columns_parent_id_idx" ON "posts_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_columns_path_idx" ON "posts_blocks_columns" USING btree ("_path");
  CREATE INDEX "posts_blocks_hero_buttons_order_idx" ON "posts_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_buttons_parent_id_idx" ON "posts_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_order_idx" ON "posts_blocks_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_hero_parent_id_idx" ON "posts_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_hero_path_idx" ON "posts_blocks_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_hero_image_idx" ON "posts_blocks_hero" USING btree ("image_id");
  CREATE INDEX "posts_blocks_rich_text_order_idx" ON "posts_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_rich_text_parent_id_idx" ON "posts_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_rich_text_path_idx" ON "posts_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_text_bullets_order_idx" ON "posts_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "posts_blocks_image_text_bullets_parent_id_idx" ON "posts_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_image_text_order_idx" ON "posts_blocks_image_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_image_text_parent_id_idx" ON "posts_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_image_text_path_idx" ON "posts_blocks_image_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_text_image_idx" ON "posts_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "posts_blocks_feature_grid_items_order_idx" ON "posts_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_feature_grid_items_parent_id_idx" ON "posts_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_grid_items_image_idx" ON "posts_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_feature_grid_order_idx" ON "posts_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_feature_grid_parent_id_idx" ON "posts_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_feature_grid_path_idx" ON "posts_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "posts_blocks_steps_steps_order_idx" ON "posts_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "posts_blocks_steps_steps_parent_id_idx" ON "posts_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_steps_steps_image_idx" ON "posts_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "posts_blocks_steps_order_idx" ON "posts_blocks_steps" USING btree ("_order");
  CREATE INDEX "posts_blocks_steps_parent_id_idx" ON "posts_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_steps_path_idx" ON "posts_blocks_steps" USING btree ("_path");
  CREATE INDEX "posts_blocks_tabs_tabs_order_idx" ON "posts_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "posts_blocks_tabs_tabs_parent_id_idx" ON "posts_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_tabs_tabs_image_idx" ON "posts_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "posts_blocks_tabs_order_idx" ON "posts_blocks_tabs" USING btree ("_order");
  CREATE INDEX "posts_blocks_tabs_parent_id_idx" ON "posts_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_tabs_path_idx" ON "posts_blocks_tabs" USING btree ("_path");
  CREATE INDEX "posts_blocks_faq_items_order_idx" ON "posts_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_items_parent_id_idx" ON "posts_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_order_idx" ON "posts_blocks_faq" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_parent_id_idx" ON "posts_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_path_idx" ON "posts_blocks_faq" USING btree ("_path");
  CREATE INDEX "posts_blocks_testimonials_items_order_idx" ON "posts_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_testimonials_items_parent_id_idx" ON "posts_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_testimonials_items_image_idx" ON "posts_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_testimonials_order_idx" ON "posts_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "posts_blocks_testimonials_parent_id_idx" ON "posts_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_testimonials_path_idx" ON "posts_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "posts_blocks_pricing_plans_features_order_idx" ON "posts_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "posts_blocks_pricing_plans_features_parent_id_idx" ON "posts_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_pricing_plans_order_idx" ON "posts_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "posts_blocks_pricing_plans_parent_id_idx" ON "posts_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_pricing_order_idx" ON "posts_blocks_pricing" USING btree ("_order");
  CREATE INDEX "posts_blocks_pricing_parent_id_idx" ON "posts_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_pricing_path_idx" ON "posts_blocks_pricing" USING btree ("_path");
  CREATE INDEX "posts_blocks_cta_order_idx" ON "posts_blocks_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_parent_id_idx" ON "posts_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_path_idx" ON "posts_blocks_cta" USING btree ("_path");
  CREATE INDEX "posts_blocks_post_feed_order_idx" ON "posts_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "posts_blocks_post_feed_parent_id_idx" ON "posts_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_post_feed_path_idx" ON "posts_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "posts_blocks_post_feed_category_idx" ON "posts_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "posts_blocks_contact_form_details_order_idx" ON "posts_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "posts_blocks_contact_form_details_parent_id_idx" ON "posts_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_form_order_idx" ON "posts_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "posts_blocks_contact_form_parent_id_idx" ON "posts_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_contact_form_path_idx" ON "posts_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "posts_blocks_contact_form_form_idx" ON "posts_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "posts_blocks_html_order_idx" ON "posts_blocks_html" USING btree ("_order");
  CREATE INDEX "posts_blocks_html_parent_id_idx" ON "posts_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_html_path_idx" ON "posts_blocks_html" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_heading_order_idx" ON "_posts_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_heading_parent_id_idx" ON "_posts_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_heading_path_idx" ON "_posts_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_order_idx" ON "_posts_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_parent_id_idx" ON "_posts_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_path_idx" ON "_posts_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_order_idx" ON "_posts_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_image_parent_id_idx" ON "_posts_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_image_path_idx" ON "_posts_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_image_idx" ON "_posts_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_button_buttons_order_idx" ON "_posts_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_button_buttons_parent_id_idx" ON "_posts_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_button_order_idx" ON "_posts_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_button_parent_id_idx" ON "_posts_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_button_path_idx" ON "_posts_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_quote_order_idx" ON "_posts_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_quote_parent_id_idx" ON "_posts_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_quote_path_idx" ON "_posts_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_spacer_order_idx" ON "_posts_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_spacer_parent_id_idx" ON "_posts_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_spacer_path_idx" ON "_posts_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_divider_order_idx" ON "_posts_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_divider_parent_id_idx" ON "_posts_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_divider_path_idx" ON "_posts_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_gallery_images_order_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_images_parent_id_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_image_idx" ON "_posts_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_video_order_idx" ON "_posts_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_video_parent_id_idx" ON "_posts_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_video_path_idx" ON "_posts_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_columns_columns_order_idx" ON "_posts_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_columns_columns_parent_id_idx" ON "_posts_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_columns_columns_image_idx" ON "_posts_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_columns_order_idx" ON "_posts_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_columns_parent_id_idx" ON "_posts_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_columns_path_idx" ON "_posts_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_hero_buttons_order_idx" ON "_posts_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_buttons_parent_id_idx" ON "_posts_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_order_idx" ON "_posts_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_hero_parent_id_idx" ON "_posts_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_hero_path_idx" ON "_posts_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_hero_image_idx" ON "_posts_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_rich_text_order_idx" ON "_posts_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_rich_text_parent_id_idx" ON "_posts_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_rich_text_path_idx" ON "_posts_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_text_bullets_order_idx" ON "_posts_v_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_image_text_bullets_parent_id_idx" ON "_posts_v_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_image_text_order_idx" ON "_posts_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_image_text_parent_id_idx" ON "_posts_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_image_text_path_idx" ON "_posts_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_text_image_idx" ON "_posts_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_feature_grid_items_order_idx" ON "_posts_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_feature_grid_items_parent_id_idx" ON "_posts_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_grid_items_image_idx" ON "_posts_v_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_feature_grid_order_idx" ON "_posts_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_feature_grid_parent_id_idx" ON "_posts_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_feature_grid_path_idx" ON "_posts_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_steps_steps_order_idx" ON "_posts_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_steps_steps_parent_id_idx" ON "_posts_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_steps_steps_image_idx" ON "_posts_v_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_steps_order_idx" ON "_posts_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_steps_parent_id_idx" ON "_posts_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_steps_path_idx" ON "_posts_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_tabs_tabs_order_idx" ON "_posts_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_tabs_tabs_parent_id_idx" ON "_posts_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_tabs_tabs_image_idx" ON "_posts_v_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_tabs_order_idx" ON "_posts_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_tabs_parent_id_idx" ON "_posts_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_tabs_path_idx" ON "_posts_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_faq_items_order_idx" ON "_posts_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_items_parent_id_idx" ON "_posts_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_order_idx" ON "_posts_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_parent_id_idx" ON "_posts_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_path_idx" ON "_posts_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_testimonials_items_order_idx" ON "_posts_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_testimonials_items_parent_id_idx" ON "_posts_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_testimonials_items_image_idx" ON "_posts_v_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_testimonials_order_idx" ON "_posts_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_testimonials_parent_id_idx" ON "_posts_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_testimonials_path_idx" ON "_posts_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_pricing_plans_features_order_idx" ON "_posts_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_pricing_plans_features_parent_id_idx" ON "_posts_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_pricing_plans_order_idx" ON "_posts_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_pricing_plans_parent_id_idx" ON "_posts_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_pricing_order_idx" ON "_posts_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_pricing_parent_id_idx" ON "_posts_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_pricing_path_idx" ON "_posts_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_cta_order_idx" ON "_posts_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_parent_id_idx" ON "_posts_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_path_idx" ON "_posts_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_post_feed_order_idx" ON "_posts_v_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_post_feed_parent_id_idx" ON "_posts_v_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_post_feed_path_idx" ON "_posts_v_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_post_feed_category_idx" ON "_posts_v_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "_posts_v_blocks_contact_form_details_order_idx" ON "_posts_v_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contact_form_details_parent_id_idx" ON "_posts_v_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_form_order_idx" ON "_posts_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_contact_form_parent_id_idx" ON "_posts_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_contact_form_path_idx" ON "_posts_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_contact_form_form_idx" ON "_posts_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_posts_v_blocks_html_order_idx" ON "_posts_v_blocks_html" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_html_parent_id_idx" ON "_posts_v_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_html_path_idx" ON "_posts_v_blocks_html" USING btree ("_path");
  CREATE INDEX "guides_blocks_heading_order_idx" ON "guides_blocks_heading" USING btree ("_order");
  CREATE INDEX "guides_blocks_heading_parent_id_idx" ON "guides_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_heading_path_idx" ON "guides_blocks_heading" USING btree ("_path");
  CREATE INDEX "guides_blocks_text_order_idx" ON "guides_blocks_text" USING btree ("_order");
  CREATE INDEX "guides_blocks_text_parent_id_idx" ON "guides_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_text_path_idx" ON "guides_blocks_text" USING btree ("_path");
  CREATE INDEX "guides_blocks_image_order_idx" ON "guides_blocks_image" USING btree ("_order");
  CREATE INDEX "guides_blocks_image_parent_id_idx" ON "guides_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_image_path_idx" ON "guides_blocks_image" USING btree ("_path");
  CREATE INDEX "guides_blocks_image_image_idx" ON "guides_blocks_image" USING btree ("image_id");
  CREATE INDEX "guides_blocks_button_buttons_order_idx" ON "guides_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "guides_blocks_button_buttons_parent_id_idx" ON "guides_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_button_order_idx" ON "guides_blocks_button" USING btree ("_order");
  CREATE INDEX "guides_blocks_button_parent_id_idx" ON "guides_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_button_path_idx" ON "guides_blocks_button" USING btree ("_path");
  CREATE INDEX "guides_blocks_quote_order_idx" ON "guides_blocks_quote" USING btree ("_order");
  CREATE INDEX "guides_blocks_quote_parent_id_idx" ON "guides_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_quote_path_idx" ON "guides_blocks_quote" USING btree ("_path");
  CREATE INDEX "guides_blocks_spacer_order_idx" ON "guides_blocks_spacer" USING btree ("_order");
  CREATE INDEX "guides_blocks_spacer_parent_id_idx" ON "guides_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_spacer_path_idx" ON "guides_blocks_spacer" USING btree ("_path");
  CREATE INDEX "guides_blocks_divider_order_idx" ON "guides_blocks_divider" USING btree ("_order");
  CREATE INDEX "guides_blocks_divider_parent_id_idx" ON "guides_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_divider_path_idx" ON "guides_blocks_divider" USING btree ("_path");
  CREATE INDEX "guides_blocks_gallery_images_order_idx" ON "guides_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "guides_blocks_gallery_images_parent_id_idx" ON "guides_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_gallery_images_image_idx" ON "guides_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "guides_blocks_gallery_order_idx" ON "guides_blocks_gallery" USING btree ("_order");
  CREATE INDEX "guides_blocks_gallery_parent_id_idx" ON "guides_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_gallery_path_idx" ON "guides_blocks_gallery" USING btree ("_path");
  CREATE INDEX "guides_blocks_video_order_idx" ON "guides_blocks_video" USING btree ("_order");
  CREATE INDEX "guides_blocks_video_parent_id_idx" ON "guides_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_video_path_idx" ON "guides_blocks_video" USING btree ("_path");
  CREATE INDEX "guides_blocks_columns_columns_order_idx" ON "guides_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "guides_blocks_columns_columns_parent_id_idx" ON "guides_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_columns_columns_image_idx" ON "guides_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "guides_blocks_columns_order_idx" ON "guides_blocks_columns" USING btree ("_order");
  CREATE INDEX "guides_blocks_columns_parent_id_idx" ON "guides_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_columns_path_idx" ON "guides_blocks_columns" USING btree ("_path");
  CREATE INDEX "guides_blocks_hero_buttons_order_idx" ON "guides_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "guides_blocks_hero_buttons_parent_id_idx" ON "guides_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_hero_order_idx" ON "guides_blocks_hero" USING btree ("_order");
  CREATE INDEX "guides_blocks_hero_parent_id_idx" ON "guides_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_hero_path_idx" ON "guides_blocks_hero" USING btree ("_path");
  CREATE INDEX "guides_blocks_hero_image_idx" ON "guides_blocks_hero" USING btree ("image_id");
  CREATE INDEX "guides_blocks_rich_text_order_idx" ON "guides_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "guides_blocks_rich_text_parent_id_idx" ON "guides_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_rich_text_path_idx" ON "guides_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "guides_blocks_image_text_bullets_order_idx" ON "guides_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "guides_blocks_image_text_bullets_parent_id_idx" ON "guides_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_image_text_order_idx" ON "guides_blocks_image_text" USING btree ("_order");
  CREATE INDEX "guides_blocks_image_text_parent_id_idx" ON "guides_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_image_text_path_idx" ON "guides_blocks_image_text" USING btree ("_path");
  CREATE INDEX "guides_blocks_image_text_image_idx" ON "guides_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "guides_blocks_feature_grid_items_order_idx" ON "guides_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "guides_blocks_feature_grid_items_parent_id_idx" ON "guides_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_feature_grid_items_image_idx" ON "guides_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "guides_blocks_feature_grid_order_idx" ON "guides_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "guides_blocks_feature_grid_parent_id_idx" ON "guides_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_feature_grid_path_idx" ON "guides_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "guides_blocks_steps_steps_order_idx" ON "guides_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "guides_blocks_steps_steps_parent_id_idx" ON "guides_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_steps_steps_image_idx" ON "guides_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "guides_blocks_steps_order_idx" ON "guides_blocks_steps" USING btree ("_order");
  CREATE INDEX "guides_blocks_steps_parent_id_idx" ON "guides_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_steps_path_idx" ON "guides_blocks_steps" USING btree ("_path");
  CREATE INDEX "guides_blocks_tabs_tabs_order_idx" ON "guides_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "guides_blocks_tabs_tabs_parent_id_idx" ON "guides_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_tabs_tabs_image_idx" ON "guides_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "guides_blocks_tabs_order_idx" ON "guides_blocks_tabs" USING btree ("_order");
  CREATE INDEX "guides_blocks_tabs_parent_id_idx" ON "guides_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_tabs_path_idx" ON "guides_blocks_tabs" USING btree ("_path");
  CREATE INDEX "guides_blocks_faq_items_order_idx" ON "guides_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "guides_blocks_faq_items_parent_id_idx" ON "guides_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_faq_order_idx" ON "guides_blocks_faq" USING btree ("_order");
  CREATE INDEX "guides_blocks_faq_parent_id_idx" ON "guides_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_faq_path_idx" ON "guides_blocks_faq" USING btree ("_path");
  CREATE INDEX "guides_blocks_testimonials_items_order_idx" ON "guides_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "guides_blocks_testimonials_items_parent_id_idx" ON "guides_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_testimonials_items_image_idx" ON "guides_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "guides_blocks_testimonials_order_idx" ON "guides_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "guides_blocks_testimonials_parent_id_idx" ON "guides_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_testimonials_path_idx" ON "guides_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "guides_blocks_pricing_plans_features_order_idx" ON "guides_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "guides_blocks_pricing_plans_features_parent_id_idx" ON "guides_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_pricing_plans_order_idx" ON "guides_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "guides_blocks_pricing_plans_parent_id_idx" ON "guides_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_pricing_order_idx" ON "guides_blocks_pricing" USING btree ("_order");
  CREATE INDEX "guides_blocks_pricing_parent_id_idx" ON "guides_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_pricing_path_idx" ON "guides_blocks_pricing" USING btree ("_path");
  CREATE INDEX "guides_blocks_cta_order_idx" ON "guides_blocks_cta" USING btree ("_order");
  CREATE INDEX "guides_blocks_cta_parent_id_idx" ON "guides_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_cta_path_idx" ON "guides_blocks_cta" USING btree ("_path");
  CREATE INDEX "guides_blocks_post_feed_order_idx" ON "guides_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "guides_blocks_post_feed_parent_id_idx" ON "guides_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_post_feed_path_idx" ON "guides_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "guides_blocks_post_feed_category_idx" ON "guides_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "guides_blocks_contact_form_details_order_idx" ON "guides_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "guides_blocks_contact_form_details_parent_id_idx" ON "guides_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_contact_form_order_idx" ON "guides_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "guides_blocks_contact_form_parent_id_idx" ON "guides_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_contact_form_path_idx" ON "guides_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "guides_blocks_contact_form_form_idx" ON "guides_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "guides_blocks_html_order_idx" ON "guides_blocks_html" USING btree ("_order");
  CREATE INDEX "guides_blocks_html_parent_id_idx" ON "guides_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "guides_blocks_html_path_idx" ON "guides_blocks_html" USING btree ("_path");
  CREATE INDEX "guides_rels_order_idx" ON "guides_rels" USING btree ("order");
  CREATE INDEX "guides_rels_parent_idx" ON "guides_rels" USING btree ("parent_id");
  CREATE INDEX "guides_rels_path_idx" ON "guides_rels" USING btree ("path");
  CREATE INDEX "guides_rels_pages_id_idx" ON "guides_rels" USING btree ("pages_id");
  CREATE INDEX "guides_rels_posts_id_idx" ON "guides_rels" USING btree ("posts_id");
  CREATE INDEX "guides_rels_guides_id_idx" ON "guides_rels" USING btree ("guides_id");
  CREATE INDEX "guides_rels_cases_id_idx" ON "guides_rels" USING btree ("cases_id");
  CREATE INDEX "guides_rels_updates_id_idx" ON "guides_rels" USING btree ("updates_id");
  CREATE INDEX "guides_rels_reviews_id_idx" ON "guides_rels" USING btree ("reviews_id");
  CREATE INDEX "guides_rels_categories_id_idx" ON "guides_rels" USING btree ("categories_id");
  CREATE INDEX "_guides_v_blocks_heading_order_idx" ON "_guides_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_heading_parent_id_idx" ON "_guides_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_heading_path_idx" ON "_guides_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_text_order_idx" ON "_guides_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_text_parent_id_idx" ON "_guides_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_text_path_idx" ON "_guides_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_image_order_idx" ON "_guides_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_image_parent_id_idx" ON "_guides_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_image_path_idx" ON "_guides_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_image_image_idx" ON "_guides_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_button_buttons_order_idx" ON "_guides_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_button_buttons_parent_id_idx" ON "_guides_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_button_order_idx" ON "_guides_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_button_parent_id_idx" ON "_guides_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_button_path_idx" ON "_guides_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_quote_order_idx" ON "_guides_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_quote_parent_id_idx" ON "_guides_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_quote_path_idx" ON "_guides_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_spacer_order_idx" ON "_guides_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_spacer_parent_id_idx" ON "_guides_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_spacer_path_idx" ON "_guides_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_divider_order_idx" ON "_guides_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_divider_parent_id_idx" ON "_guides_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_divider_path_idx" ON "_guides_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_gallery_images_order_idx" ON "_guides_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_gallery_images_parent_id_idx" ON "_guides_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_gallery_images_image_idx" ON "_guides_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_gallery_order_idx" ON "_guides_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_gallery_parent_id_idx" ON "_guides_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_gallery_path_idx" ON "_guides_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_video_order_idx" ON "_guides_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_video_parent_id_idx" ON "_guides_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_video_path_idx" ON "_guides_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_columns_columns_order_idx" ON "_guides_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_columns_columns_parent_id_idx" ON "_guides_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_columns_columns_image_idx" ON "_guides_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_columns_order_idx" ON "_guides_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_columns_parent_id_idx" ON "_guides_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_columns_path_idx" ON "_guides_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_hero_buttons_order_idx" ON "_guides_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_hero_buttons_parent_id_idx" ON "_guides_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_hero_order_idx" ON "_guides_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_hero_parent_id_idx" ON "_guides_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_hero_path_idx" ON "_guides_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_hero_image_idx" ON "_guides_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_rich_text_order_idx" ON "_guides_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_rich_text_parent_id_idx" ON "_guides_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_rich_text_path_idx" ON "_guides_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_image_text_bullets_order_idx" ON "_guides_v_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_image_text_bullets_parent_id_idx" ON "_guides_v_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_image_text_order_idx" ON "_guides_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_image_text_parent_id_idx" ON "_guides_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_image_text_path_idx" ON "_guides_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_image_text_image_idx" ON "_guides_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_feature_grid_items_order_idx" ON "_guides_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_feature_grid_items_parent_id_idx" ON "_guides_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_feature_grid_items_image_idx" ON "_guides_v_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_feature_grid_order_idx" ON "_guides_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_feature_grid_parent_id_idx" ON "_guides_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_feature_grid_path_idx" ON "_guides_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_steps_steps_order_idx" ON "_guides_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_steps_steps_parent_id_idx" ON "_guides_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_steps_steps_image_idx" ON "_guides_v_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_steps_order_idx" ON "_guides_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_steps_parent_id_idx" ON "_guides_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_steps_path_idx" ON "_guides_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_tabs_tabs_order_idx" ON "_guides_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_tabs_tabs_parent_id_idx" ON "_guides_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_tabs_tabs_image_idx" ON "_guides_v_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_tabs_order_idx" ON "_guides_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_tabs_parent_id_idx" ON "_guides_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_tabs_path_idx" ON "_guides_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_faq_items_order_idx" ON "_guides_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_faq_items_parent_id_idx" ON "_guides_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_faq_order_idx" ON "_guides_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_faq_parent_id_idx" ON "_guides_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_faq_path_idx" ON "_guides_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_testimonials_items_order_idx" ON "_guides_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_testimonials_items_parent_id_idx" ON "_guides_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_testimonials_items_image_idx" ON "_guides_v_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "_guides_v_blocks_testimonials_order_idx" ON "_guides_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_testimonials_parent_id_idx" ON "_guides_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_testimonials_path_idx" ON "_guides_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_pricing_plans_features_order_idx" ON "_guides_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_pricing_plans_features_parent_id_idx" ON "_guides_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_pricing_plans_order_idx" ON "_guides_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_pricing_plans_parent_id_idx" ON "_guides_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_pricing_order_idx" ON "_guides_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_pricing_parent_id_idx" ON "_guides_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_pricing_path_idx" ON "_guides_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_cta_order_idx" ON "_guides_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_cta_parent_id_idx" ON "_guides_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_cta_path_idx" ON "_guides_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_post_feed_order_idx" ON "_guides_v_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_post_feed_parent_id_idx" ON "_guides_v_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_post_feed_path_idx" ON "_guides_v_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_post_feed_category_idx" ON "_guides_v_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "_guides_v_blocks_contact_form_details_order_idx" ON "_guides_v_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_contact_form_details_parent_id_idx" ON "_guides_v_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_contact_form_order_idx" ON "_guides_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_contact_form_parent_id_idx" ON "_guides_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_contact_form_path_idx" ON "_guides_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_guides_v_blocks_contact_form_form_idx" ON "_guides_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_guides_v_blocks_html_order_idx" ON "_guides_v_blocks_html" USING btree ("_order");
  CREATE INDEX "_guides_v_blocks_html_parent_id_idx" ON "_guides_v_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "_guides_v_blocks_html_path_idx" ON "_guides_v_blocks_html" USING btree ("_path");
  CREATE INDEX "_guides_v_rels_order_idx" ON "_guides_v_rels" USING btree ("order");
  CREATE INDEX "_guides_v_rels_parent_idx" ON "_guides_v_rels" USING btree ("parent_id");
  CREATE INDEX "_guides_v_rels_path_idx" ON "_guides_v_rels" USING btree ("path");
  CREATE INDEX "_guides_v_rels_pages_id_idx" ON "_guides_v_rels" USING btree ("pages_id");
  CREATE INDEX "_guides_v_rels_posts_id_idx" ON "_guides_v_rels" USING btree ("posts_id");
  CREATE INDEX "_guides_v_rels_guides_id_idx" ON "_guides_v_rels" USING btree ("guides_id");
  CREATE INDEX "_guides_v_rels_cases_id_idx" ON "_guides_v_rels" USING btree ("cases_id");
  CREATE INDEX "_guides_v_rels_updates_id_idx" ON "_guides_v_rels" USING btree ("updates_id");
  CREATE INDEX "_guides_v_rels_reviews_id_idx" ON "_guides_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_guides_v_rels_categories_id_idx" ON "_guides_v_rels" USING btree ("categories_id");
  CREATE INDEX "cases_blocks_heading_order_idx" ON "cases_blocks_heading" USING btree ("_order");
  CREATE INDEX "cases_blocks_heading_parent_id_idx" ON "cases_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_heading_path_idx" ON "cases_blocks_heading" USING btree ("_path");
  CREATE INDEX "cases_blocks_text_order_idx" ON "cases_blocks_text" USING btree ("_order");
  CREATE INDEX "cases_blocks_text_parent_id_idx" ON "cases_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_text_path_idx" ON "cases_blocks_text" USING btree ("_path");
  CREATE INDEX "cases_blocks_image_order_idx" ON "cases_blocks_image" USING btree ("_order");
  CREATE INDEX "cases_blocks_image_parent_id_idx" ON "cases_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_image_path_idx" ON "cases_blocks_image" USING btree ("_path");
  CREATE INDEX "cases_blocks_image_image_idx" ON "cases_blocks_image" USING btree ("image_id");
  CREATE INDEX "cases_blocks_button_buttons_order_idx" ON "cases_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "cases_blocks_button_buttons_parent_id_idx" ON "cases_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_button_order_idx" ON "cases_blocks_button" USING btree ("_order");
  CREATE INDEX "cases_blocks_button_parent_id_idx" ON "cases_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_button_path_idx" ON "cases_blocks_button" USING btree ("_path");
  CREATE INDEX "cases_blocks_quote_order_idx" ON "cases_blocks_quote" USING btree ("_order");
  CREATE INDEX "cases_blocks_quote_parent_id_idx" ON "cases_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_quote_path_idx" ON "cases_blocks_quote" USING btree ("_path");
  CREATE INDEX "cases_blocks_spacer_order_idx" ON "cases_blocks_spacer" USING btree ("_order");
  CREATE INDEX "cases_blocks_spacer_parent_id_idx" ON "cases_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_spacer_path_idx" ON "cases_blocks_spacer" USING btree ("_path");
  CREATE INDEX "cases_blocks_divider_order_idx" ON "cases_blocks_divider" USING btree ("_order");
  CREATE INDEX "cases_blocks_divider_parent_id_idx" ON "cases_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_divider_path_idx" ON "cases_blocks_divider" USING btree ("_path");
  CREATE INDEX "cases_blocks_gallery_images_order_idx" ON "cases_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "cases_blocks_gallery_images_parent_id_idx" ON "cases_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_gallery_images_image_idx" ON "cases_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "cases_blocks_gallery_order_idx" ON "cases_blocks_gallery" USING btree ("_order");
  CREATE INDEX "cases_blocks_gallery_parent_id_idx" ON "cases_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_gallery_path_idx" ON "cases_blocks_gallery" USING btree ("_path");
  CREATE INDEX "cases_blocks_video_order_idx" ON "cases_blocks_video" USING btree ("_order");
  CREATE INDEX "cases_blocks_video_parent_id_idx" ON "cases_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_video_path_idx" ON "cases_blocks_video" USING btree ("_path");
  CREATE INDEX "cases_blocks_columns_columns_order_idx" ON "cases_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "cases_blocks_columns_columns_parent_id_idx" ON "cases_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_columns_columns_image_idx" ON "cases_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "cases_blocks_columns_order_idx" ON "cases_blocks_columns" USING btree ("_order");
  CREATE INDEX "cases_blocks_columns_parent_id_idx" ON "cases_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_columns_path_idx" ON "cases_blocks_columns" USING btree ("_path");
  CREATE INDEX "cases_blocks_hero_buttons_order_idx" ON "cases_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "cases_blocks_hero_buttons_parent_id_idx" ON "cases_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_hero_order_idx" ON "cases_blocks_hero" USING btree ("_order");
  CREATE INDEX "cases_blocks_hero_parent_id_idx" ON "cases_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_hero_path_idx" ON "cases_blocks_hero" USING btree ("_path");
  CREATE INDEX "cases_blocks_hero_image_idx" ON "cases_blocks_hero" USING btree ("image_id");
  CREATE INDEX "cases_blocks_rich_text_order_idx" ON "cases_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "cases_blocks_rich_text_parent_id_idx" ON "cases_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_rich_text_path_idx" ON "cases_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "cases_blocks_image_text_bullets_order_idx" ON "cases_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "cases_blocks_image_text_bullets_parent_id_idx" ON "cases_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_image_text_order_idx" ON "cases_blocks_image_text" USING btree ("_order");
  CREATE INDEX "cases_blocks_image_text_parent_id_idx" ON "cases_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_image_text_path_idx" ON "cases_blocks_image_text" USING btree ("_path");
  CREATE INDEX "cases_blocks_image_text_image_idx" ON "cases_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "cases_blocks_feature_grid_items_order_idx" ON "cases_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_feature_grid_items_parent_id_idx" ON "cases_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_feature_grid_items_image_idx" ON "cases_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "cases_blocks_feature_grid_order_idx" ON "cases_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "cases_blocks_feature_grid_parent_id_idx" ON "cases_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_feature_grid_path_idx" ON "cases_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "cases_blocks_steps_steps_order_idx" ON "cases_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "cases_blocks_steps_steps_parent_id_idx" ON "cases_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_steps_steps_image_idx" ON "cases_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "cases_blocks_steps_order_idx" ON "cases_blocks_steps" USING btree ("_order");
  CREATE INDEX "cases_blocks_steps_parent_id_idx" ON "cases_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_steps_path_idx" ON "cases_blocks_steps" USING btree ("_path");
  CREATE INDEX "cases_blocks_tabs_tabs_order_idx" ON "cases_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "cases_blocks_tabs_tabs_parent_id_idx" ON "cases_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_tabs_tabs_image_idx" ON "cases_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "cases_blocks_tabs_order_idx" ON "cases_blocks_tabs" USING btree ("_order");
  CREATE INDEX "cases_blocks_tabs_parent_id_idx" ON "cases_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_tabs_path_idx" ON "cases_blocks_tabs" USING btree ("_path");
  CREATE INDEX "cases_blocks_faq_items_order_idx" ON "cases_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_faq_items_parent_id_idx" ON "cases_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_faq_order_idx" ON "cases_blocks_faq" USING btree ("_order");
  CREATE INDEX "cases_blocks_faq_parent_id_idx" ON "cases_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_faq_path_idx" ON "cases_blocks_faq" USING btree ("_path");
  CREATE INDEX "cases_blocks_testimonials_items_order_idx" ON "cases_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "cases_blocks_testimonials_items_parent_id_idx" ON "cases_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_testimonials_items_image_idx" ON "cases_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "cases_blocks_testimonials_order_idx" ON "cases_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "cases_blocks_testimonials_parent_id_idx" ON "cases_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_testimonials_path_idx" ON "cases_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "cases_blocks_pricing_plans_features_order_idx" ON "cases_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "cases_blocks_pricing_plans_features_parent_id_idx" ON "cases_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_pricing_plans_order_idx" ON "cases_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "cases_blocks_pricing_plans_parent_id_idx" ON "cases_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_pricing_order_idx" ON "cases_blocks_pricing" USING btree ("_order");
  CREATE INDEX "cases_blocks_pricing_parent_id_idx" ON "cases_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_pricing_path_idx" ON "cases_blocks_pricing" USING btree ("_path");
  CREATE INDEX "cases_blocks_cta_order_idx" ON "cases_blocks_cta" USING btree ("_order");
  CREATE INDEX "cases_blocks_cta_parent_id_idx" ON "cases_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_cta_path_idx" ON "cases_blocks_cta" USING btree ("_path");
  CREATE INDEX "cases_blocks_post_feed_order_idx" ON "cases_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "cases_blocks_post_feed_parent_id_idx" ON "cases_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_post_feed_path_idx" ON "cases_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "cases_blocks_post_feed_category_idx" ON "cases_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "cases_blocks_contact_form_details_order_idx" ON "cases_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "cases_blocks_contact_form_details_parent_id_idx" ON "cases_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_contact_form_order_idx" ON "cases_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "cases_blocks_contact_form_parent_id_idx" ON "cases_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_contact_form_path_idx" ON "cases_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "cases_blocks_contact_form_form_idx" ON "cases_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "cases_blocks_html_order_idx" ON "cases_blocks_html" USING btree ("_order");
  CREATE INDEX "cases_blocks_html_parent_id_idx" ON "cases_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "cases_blocks_html_path_idx" ON "cases_blocks_html" USING btree ("_path");
  CREATE INDEX "cases_rels_order_idx" ON "cases_rels" USING btree ("order");
  CREATE INDEX "cases_rels_parent_idx" ON "cases_rels" USING btree ("parent_id");
  CREATE INDEX "cases_rels_path_idx" ON "cases_rels" USING btree ("path");
  CREATE INDEX "cases_rels_pages_id_idx" ON "cases_rels" USING btree ("pages_id");
  CREATE INDEX "cases_rels_posts_id_idx" ON "cases_rels" USING btree ("posts_id");
  CREATE INDEX "cases_rels_guides_id_idx" ON "cases_rels" USING btree ("guides_id");
  CREATE INDEX "cases_rels_cases_id_idx" ON "cases_rels" USING btree ("cases_id");
  CREATE INDEX "cases_rels_updates_id_idx" ON "cases_rels" USING btree ("updates_id");
  CREATE INDEX "cases_rels_reviews_id_idx" ON "cases_rels" USING btree ("reviews_id");
  CREATE INDEX "cases_rels_categories_id_idx" ON "cases_rels" USING btree ("categories_id");
  CREATE INDEX "_cases_v_blocks_heading_order_idx" ON "_cases_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_heading_parent_id_idx" ON "_cases_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_heading_path_idx" ON "_cases_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_text_order_idx" ON "_cases_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_text_parent_id_idx" ON "_cases_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_text_path_idx" ON "_cases_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_image_order_idx" ON "_cases_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_image_parent_id_idx" ON "_cases_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_image_path_idx" ON "_cases_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_image_image_idx" ON "_cases_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_button_buttons_order_idx" ON "_cases_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_button_buttons_parent_id_idx" ON "_cases_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_button_order_idx" ON "_cases_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_button_parent_id_idx" ON "_cases_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_button_path_idx" ON "_cases_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_quote_order_idx" ON "_cases_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_quote_parent_id_idx" ON "_cases_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_quote_path_idx" ON "_cases_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_spacer_order_idx" ON "_cases_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_spacer_parent_id_idx" ON "_cases_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_spacer_path_idx" ON "_cases_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_divider_order_idx" ON "_cases_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_divider_parent_id_idx" ON "_cases_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_divider_path_idx" ON "_cases_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_gallery_images_order_idx" ON "_cases_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_gallery_images_parent_id_idx" ON "_cases_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_gallery_images_image_idx" ON "_cases_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_gallery_order_idx" ON "_cases_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_gallery_parent_id_idx" ON "_cases_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_gallery_path_idx" ON "_cases_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_video_order_idx" ON "_cases_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_video_parent_id_idx" ON "_cases_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_video_path_idx" ON "_cases_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_columns_columns_order_idx" ON "_cases_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_columns_columns_parent_id_idx" ON "_cases_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_columns_columns_image_idx" ON "_cases_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_columns_order_idx" ON "_cases_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_columns_parent_id_idx" ON "_cases_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_columns_path_idx" ON "_cases_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_hero_buttons_order_idx" ON "_cases_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_hero_buttons_parent_id_idx" ON "_cases_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_hero_order_idx" ON "_cases_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_hero_parent_id_idx" ON "_cases_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_hero_path_idx" ON "_cases_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_hero_image_idx" ON "_cases_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_rich_text_order_idx" ON "_cases_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_rich_text_parent_id_idx" ON "_cases_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_rich_text_path_idx" ON "_cases_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_image_text_bullets_order_idx" ON "_cases_v_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_image_text_bullets_parent_id_idx" ON "_cases_v_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_image_text_order_idx" ON "_cases_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_image_text_parent_id_idx" ON "_cases_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_image_text_path_idx" ON "_cases_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_image_text_image_idx" ON "_cases_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_feature_grid_items_order_idx" ON "_cases_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_feature_grid_items_parent_id_idx" ON "_cases_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_feature_grid_items_image_idx" ON "_cases_v_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_feature_grid_order_idx" ON "_cases_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_feature_grid_parent_id_idx" ON "_cases_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_feature_grid_path_idx" ON "_cases_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_steps_steps_order_idx" ON "_cases_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_steps_steps_parent_id_idx" ON "_cases_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_steps_steps_image_idx" ON "_cases_v_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_steps_order_idx" ON "_cases_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_steps_parent_id_idx" ON "_cases_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_steps_path_idx" ON "_cases_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_tabs_tabs_order_idx" ON "_cases_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_tabs_tabs_parent_id_idx" ON "_cases_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_tabs_tabs_image_idx" ON "_cases_v_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_tabs_order_idx" ON "_cases_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_tabs_parent_id_idx" ON "_cases_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_tabs_path_idx" ON "_cases_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_faq_items_order_idx" ON "_cases_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_faq_items_parent_id_idx" ON "_cases_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_faq_order_idx" ON "_cases_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_faq_parent_id_idx" ON "_cases_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_faq_path_idx" ON "_cases_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_testimonials_items_order_idx" ON "_cases_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_testimonials_items_parent_id_idx" ON "_cases_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_testimonials_items_image_idx" ON "_cases_v_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "_cases_v_blocks_testimonials_order_idx" ON "_cases_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_testimonials_parent_id_idx" ON "_cases_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_testimonials_path_idx" ON "_cases_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_pricing_plans_features_order_idx" ON "_cases_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_pricing_plans_features_parent_id_idx" ON "_cases_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_pricing_plans_order_idx" ON "_cases_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_pricing_plans_parent_id_idx" ON "_cases_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_pricing_order_idx" ON "_cases_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_pricing_parent_id_idx" ON "_cases_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_pricing_path_idx" ON "_cases_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_cta_order_idx" ON "_cases_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_cta_parent_id_idx" ON "_cases_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_cta_path_idx" ON "_cases_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_post_feed_order_idx" ON "_cases_v_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_post_feed_parent_id_idx" ON "_cases_v_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_post_feed_path_idx" ON "_cases_v_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_post_feed_category_idx" ON "_cases_v_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "_cases_v_blocks_contact_form_details_order_idx" ON "_cases_v_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_contact_form_details_parent_id_idx" ON "_cases_v_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_contact_form_order_idx" ON "_cases_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_contact_form_parent_id_idx" ON "_cases_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_contact_form_path_idx" ON "_cases_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_cases_v_blocks_contact_form_form_idx" ON "_cases_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_cases_v_blocks_html_order_idx" ON "_cases_v_blocks_html" USING btree ("_order");
  CREATE INDEX "_cases_v_blocks_html_parent_id_idx" ON "_cases_v_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "_cases_v_blocks_html_path_idx" ON "_cases_v_blocks_html" USING btree ("_path");
  CREATE INDEX "_cases_v_rels_order_idx" ON "_cases_v_rels" USING btree ("order");
  CREATE INDEX "_cases_v_rels_parent_idx" ON "_cases_v_rels" USING btree ("parent_id");
  CREATE INDEX "_cases_v_rels_path_idx" ON "_cases_v_rels" USING btree ("path");
  CREATE INDEX "_cases_v_rels_pages_id_idx" ON "_cases_v_rels" USING btree ("pages_id");
  CREATE INDEX "_cases_v_rels_posts_id_idx" ON "_cases_v_rels" USING btree ("posts_id");
  CREATE INDEX "_cases_v_rels_guides_id_idx" ON "_cases_v_rels" USING btree ("guides_id");
  CREATE INDEX "_cases_v_rels_cases_id_idx" ON "_cases_v_rels" USING btree ("cases_id");
  CREATE INDEX "_cases_v_rels_updates_id_idx" ON "_cases_v_rels" USING btree ("updates_id");
  CREATE INDEX "_cases_v_rels_reviews_id_idx" ON "_cases_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_cases_v_rels_categories_id_idx" ON "_cases_v_rels" USING btree ("categories_id");
  CREATE INDEX "updates_blocks_heading_order_idx" ON "updates_blocks_heading" USING btree ("_order");
  CREATE INDEX "updates_blocks_heading_parent_id_idx" ON "updates_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_heading_path_idx" ON "updates_blocks_heading" USING btree ("_path");
  CREATE INDEX "updates_blocks_text_order_idx" ON "updates_blocks_text" USING btree ("_order");
  CREATE INDEX "updates_blocks_text_parent_id_idx" ON "updates_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_text_path_idx" ON "updates_blocks_text" USING btree ("_path");
  CREATE INDEX "updates_blocks_image_order_idx" ON "updates_blocks_image" USING btree ("_order");
  CREATE INDEX "updates_blocks_image_parent_id_idx" ON "updates_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_image_path_idx" ON "updates_blocks_image" USING btree ("_path");
  CREATE INDEX "updates_blocks_image_image_idx" ON "updates_blocks_image" USING btree ("image_id");
  CREATE INDEX "updates_blocks_button_buttons_order_idx" ON "updates_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "updates_blocks_button_buttons_parent_id_idx" ON "updates_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_button_order_idx" ON "updates_blocks_button" USING btree ("_order");
  CREATE INDEX "updates_blocks_button_parent_id_idx" ON "updates_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_button_path_idx" ON "updates_blocks_button" USING btree ("_path");
  CREATE INDEX "updates_blocks_quote_order_idx" ON "updates_blocks_quote" USING btree ("_order");
  CREATE INDEX "updates_blocks_quote_parent_id_idx" ON "updates_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_quote_path_idx" ON "updates_blocks_quote" USING btree ("_path");
  CREATE INDEX "updates_blocks_spacer_order_idx" ON "updates_blocks_spacer" USING btree ("_order");
  CREATE INDEX "updates_blocks_spacer_parent_id_idx" ON "updates_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_spacer_path_idx" ON "updates_blocks_spacer" USING btree ("_path");
  CREATE INDEX "updates_blocks_divider_order_idx" ON "updates_blocks_divider" USING btree ("_order");
  CREATE INDEX "updates_blocks_divider_parent_id_idx" ON "updates_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_divider_path_idx" ON "updates_blocks_divider" USING btree ("_path");
  CREATE INDEX "updates_blocks_gallery_images_order_idx" ON "updates_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "updates_blocks_gallery_images_parent_id_idx" ON "updates_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_gallery_images_image_idx" ON "updates_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "updates_blocks_gallery_order_idx" ON "updates_blocks_gallery" USING btree ("_order");
  CREATE INDEX "updates_blocks_gallery_parent_id_idx" ON "updates_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_gallery_path_idx" ON "updates_blocks_gallery" USING btree ("_path");
  CREATE INDEX "updates_blocks_video_order_idx" ON "updates_blocks_video" USING btree ("_order");
  CREATE INDEX "updates_blocks_video_parent_id_idx" ON "updates_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_video_path_idx" ON "updates_blocks_video" USING btree ("_path");
  CREATE INDEX "updates_blocks_columns_columns_order_idx" ON "updates_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "updates_blocks_columns_columns_parent_id_idx" ON "updates_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_columns_columns_image_idx" ON "updates_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "updates_blocks_columns_order_idx" ON "updates_blocks_columns" USING btree ("_order");
  CREATE INDEX "updates_blocks_columns_parent_id_idx" ON "updates_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_columns_path_idx" ON "updates_blocks_columns" USING btree ("_path");
  CREATE INDEX "updates_blocks_hero_buttons_order_idx" ON "updates_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "updates_blocks_hero_buttons_parent_id_idx" ON "updates_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_hero_order_idx" ON "updates_blocks_hero" USING btree ("_order");
  CREATE INDEX "updates_blocks_hero_parent_id_idx" ON "updates_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_hero_path_idx" ON "updates_blocks_hero" USING btree ("_path");
  CREATE INDEX "updates_blocks_hero_image_idx" ON "updates_blocks_hero" USING btree ("image_id");
  CREATE INDEX "updates_blocks_rich_text_order_idx" ON "updates_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "updates_blocks_rich_text_parent_id_idx" ON "updates_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_rich_text_path_idx" ON "updates_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "updates_blocks_image_text_bullets_order_idx" ON "updates_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "updates_blocks_image_text_bullets_parent_id_idx" ON "updates_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_image_text_order_idx" ON "updates_blocks_image_text" USING btree ("_order");
  CREATE INDEX "updates_blocks_image_text_parent_id_idx" ON "updates_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_image_text_path_idx" ON "updates_blocks_image_text" USING btree ("_path");
  CREATE INDEX "updates_blocks_image_text_image_idx" ON "updates_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "updates_blocks_feature_grid_items_order_idx" ON "updates_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "updates_blocks_feature_grid_items_parent_id_idx" ON "updates_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_feature_grid_items_image_idx" ON "updates_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "updates_blocks_feature_grid_order_idx" ON "updates_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "updates_blocks_feature_grid_parent_id_idx" ON "updates_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_feature_grid_path_idx" ON "updates_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "updates_blocks_steps_steps_order_idx" ON "updates_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "updates_blocks_steps_steps_parent_id_idx" ON "updates_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_steps_steps_image_idx" ON "updates_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "updates_blocks_steps_order_idx" ON "updates_blocks_steps" USING btree ("_order");
  CREATE INDEX "updates_blocks_steps_parent_id_idx" ON "updates_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_steps_path_idx" ON "updates_blocks_steps" USING btree ("_path");
  CREATE INDEX "updates_blocks_tabs_tabs_order_idx" ON "updates_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "updates_blocks_tabs_tabs_parent_id_idx" ON "updates_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_tabs_tabs_image_idx" ON "updates_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "updates_blocks_tabs_order_idx" ON "updates_blocks_tabs" USING btree ("_order");
  CREATE INDEX "updates_blocks_tabs_parent_id_idx" ON "updates_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_tabs_path_idx" ON "updates_blocks_tabs" USING btree ("_path");
  CREATE INDEX "updates_blocks_faq_items_order_idx" ON "updates_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "updates_blocks_faq_items_parent_id_idx" ON "updates_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_faq_order_idx" ON "updates_blocks_faq" USING btree ("_order");
  CREATE INDEX "updates_blocks_faq_parent_id_idx" ON "updates_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_faq_path_idx" ON "updates_blocks_faq" USING btree ("_path");
  CREATE INDEX "updates_blocks_testimonials_items_order_idx" ON "updates_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "updates_blocks_testimonials_items_parent_id_idx" ON "updates_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_testimonials_items_image_idx" ON "updates_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "updates_blocks_testimonials_order_idx" ON "updates_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "updates_blocks_testimonials_parent_id_idx" ON "updates_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_testimonials_path_idx" ON "updates_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "updates_blocks_pricing_plans_features_order_idx" ON "updates_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "updates_blocks_pricing_plans_features_parent_id_idx" ON "updates_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_pricing_plans_order_idx" ON "updates_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "updates_blocks_pricing_plans_parent_id_idx" ON "updates_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_pricing_order_idx" ON "updates_blocks_pricing" USING btree ("_order");
  CREATE INDEX "updates_blocks_pricing_parent_id_idx" ON "updates_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_pricing_path_idx" ON "updates_blocks_pricing" USING btree ("_path");
  CREATE INDEX "updates_blocks_cta_order_idx" ON "updates_blocks_cta" USING btree ("_order");
  CREATE INDEX "updates_blocks_cta_parent_id_idx" ON "updates_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_cta_path_idx" ON "updates_blocks_cta" USING btree ("_path");
  CREATE INDEX "updates_blocks_post_feed_order_idx" ON "updates_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "updates_blocks_post_feed_parent_id_idx" ON "updates_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_post_feed_path_idx" ON "updates_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "updates_blocks_post_feed_category_idx" ON "updates_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "updates_blocks_contact_form_details_order_idx" ON "updates_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "updates_blocks_contact_form_details_parent_id_idx" ON "updates_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_contact_form_order_idx" ON "updates_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "updates_blocks_contact_form_parent_id_idx" ON "updates_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_contact_form_path_idx" ON "updates_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "updates_blocks_contact_form_form_idx" ON "updates_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "updates_blocks_html_order_idx" ON "updates_blocks_html" USING btree ("_order");
  CREATE INDEX "updates_blocks_html_parent_id_idx" ON "updates_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "updates_blocks_html_path_idx" ON "updates_blocks_html" USING btree ("_path");
  CREATE INDEX "updates_rels_order_idx" ON "updates_rels" USING btree ("order");
  CREATE INDEX "updates_rels_parent_idx" ON "updates_rels" USING btree ("parent_id");
  CREATE INDEX "updates_rels_path_idx" ON "updates_rels" USING btree ("path");
  CREATE INDEX "updates_rels_pages_id_idx" ON "updates_rels" USING btree ("pages_id");
  CREATE INDEX "updates_rels_posts_id_idx" ON "updates_rels" USING btree ("posts_id");
  CREATE INDEX "updates_rels_guides_id_idx" ON "updates_rels" USING btree ("guides_id");
  CREATE INDEX "updates_rels_cases_id_idx" ON "updates_rels" USING btree ("cases_id");
  CREATE INDEX "updates_rels_updates_id_idx" ON "updates_rels" USING btree ("updates_id");
  CREATE INDEX "updates_rels_reviews_id_idx" ON "updates_rels" USING btree ("reviews_id");
  CREATE INDEX "updates_rels_categories_id_idx" ON "updates_rels" USING btree ("categories_id");
  CREATE INDEX "_updates_v_blocks_heading_order_idx" ON "_updates_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_heading_parent_id_idx" ON "_updates_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_heading_path_idx" ON "_updates_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_text_order_idx" ON "_updates_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_text_parent_id_idx" ON "_updates_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_text_path_idx" ON "_updates_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_image_order_idx" ON "_updates_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_image_parent_id_idx" ON "_updates_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_image_path_idx" ON "_updates_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_image_image_idx" ON "_updates_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_button_buttons_order_idx" ON "_updates_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_button_buttons_parent_id_idx" ON "_updates_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_button_order_idx" ON "_updates_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_button_parent_id_idx" ON "_updates_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_button_path_idx" ON "_updates_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_quote_order_idx" ON "_updates_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_quote_parent_id_idx" ON "_updates_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_quote_path_idx" ON "_updates_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_spacer_order_idx" ON "_updates_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_spacer_parent_id_idx" ON "_updates_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_spacer_path_idx" ON "_updates_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_divider_order_idx" ON "_updates_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_divider_parent_id_idx" ON "_updates_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_divider_path_idx" ON "_updates_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_gallery_images_order_idx" ON "_updates_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_gallery_images_parent_id_idx" ON "_updates_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_gallery_images_image_idx" ON "_updates_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_gallery_order_idx" ON "_updates_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_gallery_parent_id_idx" ON "_updates_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_gallery_path_idx" ON "_updates_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_video_order_idx" ON "_updates_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_video_parent_id_idx" ON "_updates_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_video_path_idx" ON "_updates_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_columns_columns_order_idx" ON "_updates_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_columns_columns_parent_id_idx" ON "_updates_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_columns_columns_image_idx" ON "_updates_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_columns_order_idx" ON "_updates_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_columns_parent_id_idx" ON "_updates_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_columns_path_idx" ON "_updates_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_hero_buttons_order_idx" ON "_updates_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_hero_buttons_parent_id_idx" ON "_updates_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_hero_order_idx" ON "_updates_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_hero_parent_id_idx" ON "_updates_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_hero_path_idx" ON "_updates_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_hero_image_idx" ON "_updates_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_rich_text_order_idx" ON "_updates_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_rich_text_parent_id_idx" ON "_updates_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_rich_text_path_idx" ON "_updates_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_image_text_bullets_order_idx" ON "_updates_v_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_image_text_bullets_parent_id_idx" ON "_updates_v_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_image_text_order_idx" ON "_updates_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_image_text_parent_id_idx" ON "_updates_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_image_text_path_idx" ON "_updates_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_image_text_image_idx" ON "_updates_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_feature_grid_items_order_idx" ON "_updates_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_feature_grid_items_parent_id_idx" ON "_updates_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_feature_grid_items_image_idx" ON "_updates_v_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_feature_grid_order_idx" ON "_updates_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_feature_grid_parent_id_idx" ON "_updates_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_feature_grid_path_idx" ON "_updates_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_steps_steps_order_idx" ON "_updates_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_steps_steps_parent_id_idx" ON "_updates_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_steps_steps_image_idx" ON "_updates_v_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_steps_order_idx" ON "_updates_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_steps_parent_id_idx" ON "_updates_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_steps_path_idx" ON "_updates_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_tabs_tabs_order_idx" ON "_updates_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_tabs_tabs_parent_id_idx" ON "_updates_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_tabs_tabs_image_idx" ON "_updates_v_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_tabs_order_idx" ON "_updates_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_tabs_parent_id_idx" ON "_updates_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_tabs_path_idx" ON "_updates_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_faq_items_order_idx" ON "_updates_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_faq_items_parent_id_idx" ON "_updates_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_faq_order_idx" ON "_updates_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_faq_parent_id_idx" ON "_updates_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_faq_path_idx" ON "_updates_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_testimonials_items_order_idx" ON "_updates_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_testimonials_items_parent_id_idx" ON "_updates_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_testimonials_items_image_idx" ON "_updates_v_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "_updates_v_blocks_testimonials_order_idx" ON "_updates_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_testimonials_parent_id_idx" ON "_updates_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_testimonials_path_idx" ON "_updates_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_pricing_plans_features_order_idx" ON "_updates_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_pricing_plans_features_parent_id_idx" ON "_updates_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_pricing_plans_order_idx" ON "_updates_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_pricing_plans_parent_id_idx" ON "_updates_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_pricing_order_idx" ON "_updates_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_pricing_parent_id_idx" ON "_updates_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_pricing_path_idx" ON "_updates_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_cta_order_idx" ON "_updates_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_cta_parent_id_idx" ON "_updates_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_cta_path_idx" ON "_updates_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_post_feed_order_idx" ON "_updates_v_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_post_feed_parent_id_idx" ON "_updates_v_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_post_feed_path_idx" ON "_updates_v_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_post_feed_category_idx" ON "_updates_v_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "_updates_v_blocks_contact_form_details_order_idx" ON "_updates_v_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_contact_form_details_parent_id_idx" ON "_updates_v_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_contact_form_order_idx" ON "_updates_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_contact_form_parent_id_idx" ON "_updates_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_contact_form_path_idx" ON "_updates_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_updates_v_blocks_contact_form_form_idx" ON "_updates_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_updates_v_blocks_html_order_idx" ON "_updates_v_blocks_html" USING btree ("_order");
  CREATE INDEX "_updates_v_blocks_html_parent_id_idx" ON "_updates_v_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "_updates_v_blocks_html_path_idx" ON "_updates_v_blocks_html" USING btree ("_path");
  CREATE INDEX "_updates_v_rels_order_idx" ON "_updates_v_rels" USING btree ("order");
  CREATE INDEX "_updates_v_rels_parent_idx" ON "_updates_v_rels" USING btree ("parent_id");
  CREATE INDEX "_updates_v_rels_path_idx" ON "_updates_v_rels" USING btree ("path");
  CREATE INDEX "_updates_v_rels_pages_id_idx" ON "_updates_v_rels" USING btree ("pages_id");
  CREATE INDEX "_updates_v_rels_posts_id_idx" ON "_updates_v_rels" USING btree ("posts_id");
  CREATE INDEX "_updates_v_rels_guides_id_idx" ON "_updates_v_rels" USING btree ("guides_id");
  CREATE INDEX "_updates_v_rels_cases_id_idx" ON "_updates_v_rels" USING btree ("cases_id");
  CREATE INDEX "_updates_v_rels_updates_id_idx" ON "_updates_v_rels" USING btree ("updates_id");
  CREATE INDEX "_updates_v_rels_reviews_id_idx" ON "_updates_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_updates_v_rels_categories_id_idx" ON "_updates_v_rels" USING btree ("categories_id");
  CREATE INDEX "reviews_blocks_heading_order_idx" ON "reviews_blocks_heading" USING btree ("_order");
  CREATE INDEX "reviews_blocks_heading_parent_id_idx" ON "reviews_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_heading_path_idx" ON "reviews_blocks_heading" USING btree ("_path");
  CREATE INDEX "reviews_blocks_text_order_idx" ON "reviews_blocks_text" USING btree ("_order");
  CREATE INDEX "reviews_blocks_text_parent_id_idx" ON "reviews_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_text_path_idx" ON "reviews_blocks_text" USING btree ("_path");
  CREATE INDEX "reviews_blocks_image_order_idx" ON "reviews_blocks_image" USING btree ("_order");
  CREATE INDEX "reviews_blocks_image_parent_id_idx" ON "reviews_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_image_path_idx" ON "reviews_blocks_image" USING btree ("_path");
  CREATE INDEX "reviews_blocks_image_image_idx" ON "reviews_blocks_image" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_button_buttons_order_idx" ON "reviews_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "reviews_blocks_button_buttons_parent_id_idx" ON "reviews_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_button_order_idx" ON "reviews_blocks_button" USING btree ("_order");
  CREATE INDEX "reviews_blocks_button_parent_id_idx" ON "reviews_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_button_path_idx" ON "reviews_blocks_button" USING btree ("_path");
  CREATE INDEX "reviews_blocks_quote_order_idx" ON "reviews_blocks_quote" USING btree ("_order");
  CREATE INDEX "reviews_blocks_quote_parent_id_idx" ON "reviews_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_quote_path_idx" ON "reviews_blocks_quote" USING btree ("_path");
  CREATE INDEX "reviews_blocks_spacer_order_idx" ON "reviews_blocks_spacer" USING btree ("_order");
  CREATE INDEX "reviews_blocks_spacer_parent_id_idx" ON "reviews_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_spacer_path_idx" ON "reviews_blocks_spacer" USING btree ("_path");
  CREATE INDEX "reviews_blocks_divider_order_idx" ON "reviews_blocks_divider" USING btree ("_order");
  CREATE INDEX "reviews_blocks_divider_parent_id_idx" ON "reviews_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_divider_path_idx" ON "reviews_blocks_divider" USING btree ("_path");
  CREATE INDEX "reviews_blocks_gallery_images_order_idx" ON "reviews_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "reviews_blocks_gallery_images_parent_id_idx" ON "reviews_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_gallery_images_image_idx" ON "reviews_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_gallery_order_idx" ON "reviews_blocks_gallery" USING btree ("_order");
  CREATE INDEX "reviews_blocks_gallery_parent_id_idx" ON "reviews_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_gallery_path_idx" ON "reviews_blocks_gallery" USING btree ("_path");
  CREATE INDEX "reviews_blocks_video_order_idx" ON "reviews_blocks_video" USING btree ("_order");
  CREATE INDEX "reviews_blocks_video_parent_id_idx" ON "reviews_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_video_path_idx" ON "reviews_blocks_video" USING btree ("_path");
  CREATE INDEX "reviews_blocks_columns_columns_order_idx" ON "reviews_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "reviews_blocks_columns_columns_parent_id_idx" ON "reviews_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_columns_columns_image_idx" ON "reviews_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_columns_order_idx" ON "reviews_blocks_columns" USING btree ("_order");
  CREATE INDEX "reviews_blocks_columns_parent_id_idx" ON "reviews_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_columns_path_idx" ON "reviews_blocks_columns" USING btree ("_path");
  CREATE INDEX "reviews_blocks_hero_buttons_order_idx" ON "reviews_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "reviews_blocks_hero_buttons_parent_id_idx" ON "reviews_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_hero_order_idx" ON "reviews_blocks_hero" USING btree ("_order");
  CREATE INDEX "reviews_blocks_hero_parent_id_idx" ON "reviews_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_hero_path_idx" ON "reviews_blocks_hero" USING btree ("_path");
  CREATE INDEX "reviews_blocks_hero_image_idx" ON "reviews_blocks_hero" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_rich_text_order_idx" ON "reviews_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "reviews_blocks_rich_text_parent_id_idx" ON "reviews_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_rich_text_path_idx" ON "reviews_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "reviews_blocks_image_text_bullets_order_idx" ON "reviews_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "reviews_blocks_image_text_bullets_parent_id_idx" ON "reviews_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_image_text_order_idx" ON "reviews_blocks_image_text" USING btree ("_order");
  CREATE INDEX "reviews_blocks_image_text_parent_id_idx" ON "reviews_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_image_text_path_idx" ON "reviews_blocks_image_text" USING btree ("_path");
  CREATE INDEX "reviews_blocks_image_text_image_idx" ON "reviews_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_feature_grid_items_order_idx" ON "reviews_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "reviews_blocks_feature_grid_items_parent_id_idx" ON "reviews_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_feature_grid_items_image_idx" ON "reviews_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_feature_grid_order_idx" ON "reviews_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "reviews_blocks_feature_grid_parent_id_idx" ON "reviews_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_feature_grid_path_idx" ON "reviews_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "reviews_blocks_steps_steps_order_idx" ON "reviews_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "reviews_blocks_steps_steps_parent_id_idx" ON "reviews_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_steps_steps_image_idx" ON "reviews_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_steps_order_idx" ON "reviews_blocks_steps" USING btree ("_order");
  CREATE INDEX "reviews_blocks_steps_parent_id_idx" ON "reviews_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_steps_path_idx" ON "reviews_blocks_steps" USING btree ("_path");
  CREATE INDEX "reviews_blocks_tabs_tabs_order_idx" ON "reviews_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "reviews_blocks_tabs_tabs_parent_id_idx" ON "reviews_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_tabs_tabs_image_idx" ON "reviews_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_tabs_order_idx" ON "reviews_blocks_tabs" USING btree ("_order");
  CREATE INDEX "reviews_blocks_tabs_parent_id_idx" ON "reviews_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_tabs_path_idx" ON "reviews_blocks_tabs" USING btree ("_path");
  CREATE INDEX "reviews_blocks_faq_items_order_idx" ON "reviews_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "reviews_blocks_faq_items_parent_id_idx" ON "reviews_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_faq_order_idx" ON "reviews_blocks_faq" USING btree ("_order");
  CREATE INDEX "reviews_blocks_faq_parent_id_idx" ON "reviews_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_faq_path_idx" ON "reviews_blocks_faq" USING btree ("_path");
  CREATE INDEX "reviews_blocks_testimonials_items_order_idx" ON "reviews_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "reviews_blocks_testimonials_items_parent_id_idx" ON "reviews_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_testimonials_items_image_idx" ON "reviews_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "reviews_blocks_testimonials_order_idx" ON "reviews_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "reviews_blocks_testimonials_parent_id_idx" ON "reviews_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_testimonials_path_idx" ON "reviews_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "reviews_blocks_pricing_plans_features_order_idx" ON "reviews_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "reviews_blocks_pricing_plans_features_parent_id_idx" ON "reviews_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_pricing_plans_order_idx" ON "reviews_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "reviews_blocks_pricing_plans_parent_id_idx" ON "reviews_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_pricing_order_idx" ON "reviews_blocks_pricing" USING btree ("_order");
  CREATE INDEX "reviews_blocks_pricing_parent_id_idx" ON "reviews_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_pricing_path_idx" ON "reviews_blocks_pricing" USING btree ("_path");
  CREATE INDEX "reviews_blocks_cta_order_idx" ON "reviews_blocks_cta" USING btree ("_order");
  CREATE INDEX "reviews_blocks_cta_parent_id_idx" ON "reviews_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_cta_path_idx" ON "reviews_blocks_cta" USING btree ("_path");
  CREATE INDEX "reviews_blocks_post_feed_order_idx" ON "reviews_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "reviews_blocks_post_feed_parent_id_idx" ON "reviews_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_post_feed_path_idx" ON "reviews_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "reviews_blocks_post_feed_category_idx" ON "reviews_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "reviews_blocks_contact_form_details_order_idx" ON "reviews_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "reviews_blocks_contact_form_details_parent_id_idx" ON "reviews_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_contact_form_order_idx" ON "reviews_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "reviews_blocks_contact_form_parent_id_idx" ON "reviews_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_contact_form_path_idx" ON "reviews_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "reviews_blocks_contact_form_form_idx" ON "reviews_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "reviews_blocks_html_order_idx" ON "reviews_blocks_html" USING btree ("_order");
  CREATE INDEX "reviews_blocks_html_parent_id_idx" ON "reviews_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "reviews_blocks_html_path_idx" ON "reviews_blocks_html" USING btree ("_path");
  CREATE INDEX "reviews_rels_order_idx" ON "reviews_rels" USING btree ("order");
  CREATE INDEX "reviews_rels_parent_idx" ON "reviews_rels" USING btree ("parent_id");
  CREATE INDEX "reviews_rels_path_idx" ON "reviews_rels" USING btree ("path");
  CREATE INDEX "reviews_rels_pages_id_idx" ON "reviews_rels" USING btree ("pages_id");
  CREATE INDEX "reviews_rels_posts_id_idx" ON "reviews_rels" USING btree ("posts_id");
  CREATE INDEX "reviews_rels_guides_id_idx" ON "reviews_rels" USING btree ("guides_id");
  CREATE INDEX "reviews_rels_cases_id_idx" ON "reviews_rels" USING btree ("cases_id");
  CREATE INDEX "reviews_rels_updates_id_idx" ON "reviews_rels" USING btree ("updates_id");
  CREATE INDEX "reviews_rels_reviews_id_idx" ON "reviews_rels" USING btree ("reviews_id");
  CREATE INDEX "reviews_rels_categories_id_idx" ON "reviews_rels" USING btree ("categories_id");
  CREATE INDEX "_reviews_v_blocks_heading_order_idx" ON "_reviews_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_heading_parent_id_idx" ON "_reviews_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_heading_path_idx" ON "_reviews_v_blocks_heading" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_text_order_idx" ON "_reviews_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_text_parent_id_idx" ON "_reviews_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_text_path_idx" ON "_reviews_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_image_order_idx" ON "_reviews_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_image_parent_id_idx" ON "_reviews_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_image_path_idx" ON "_reviews_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_image_image_idx" ON "_reviews_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_button_buttons_order_idx" ON "_reviews_v_blocks_button_buttons" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_button_buttons_parent_id_idx" ON "_reviews_v_blocks_button_buttons" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_button_order_idx" ON "_reviews_v_blocks_button" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_button_parent_id_idx" ON "_reviews_v_blocks_button" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_button_path_idx" ON "_reviews_v_blocks_button" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_quote_order_idx" ON "_reviews_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_quote_parent_id_idx" ON "_reviews_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_quote_path_idx" ON "_reviews_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_spacer_order_idx" ON "_reviews_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_spacer_parent_id_idx" ON "_reviews_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_spacer_path_idx" ON "_reviews_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_divider_order_idx" ON "_reviews_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_divider_parent_id_idx" ON "_reviews_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_divider_path_idx" ON "_reviews_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_gallery_images_order_idx" ON "_reviews_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_gallery_images_parent_id_idx" ON "_reviews_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_gallery_images_image_idx" ON "_reviews_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_gallery_order_idx" ON "_reviews_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_gallery_parent_id_idx" ON "_reviews_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_gallery_path_idx" ON "_reviews_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_video_order_idx" ON "_reviews_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_video_parent_id_idx" ON "_reviews_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_video_path_idx" ON "_reviews_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_columns_columns_order_idx" ON "_reviews_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_columns_columns_parent_id_idx" ON "_reviews_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_columns_columns_image_idx" ON "_reviews_v_blocks_columns_columns" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_columns_order_idx" ON "_reviews_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_columns_parent_id_idx" ON "_reviews_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_columns_path_idx" ON "_reviews_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_hero_buttons_order_idx" ON "_reviews_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_hero_buttons_parent_id_idx" ON "_reviews_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_hero_order_idx" ON "_reviews_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_hero_parent_id_idx" ON "_reviews_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_hero_path_idx" ON "_reviews_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_hero_image_idx" ON "_reviews_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_rich_text_order_idx" ON "_reviews_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_rich_text_parent_id_idx" ON "_reviews_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_rich_text_path_idx" ON "_reviews_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_image_text_bullets_order_idx" ON "_reviews_v_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_image_text_bullets_parent_id_idx" ON "_reviews_v_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_image_text_order_idx" ON "_reviews_v_blocks_image_text" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_image_text_parent_id_idx" ON "_reviews_v_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_image_text_path_idx" ON "_reviews_v_blocks_image_text" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_image_text_image_idx" ON "_reviews_v_blocks_image_text" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_feature_grid_items_order_idx" ON "_reviews_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_feature_grid_items_parent_id_idx" ON "_reviews_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_feature_grid_items_image_idx" ON "_reviews_v_blocks_feature_grid_items" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_feature_grid_order_idx" ON "_reviews_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_feature_grid_parent_id_idx" ON "_reviews_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_feature_grid_path_idx" ON "_reviews_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_steps_steps_order_idx" ON "_reviews_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_steps_steps_parent_id_idx" ON "_reviews_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_steps_steps_image_idx" ON "_reviews_v_blocks_steps_steps" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_steps_order_idx" ON "_reviews_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_steps_parent_id_idx" ON "_reviews_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_steps_path_idx" ON "_reviews_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_tabs_tabs_order_idx" ON "_reviews_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_tabs_tabs_parent_id_idx" ON "_reviews_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_tabs_tabs_image_idx" ON "_reviews_v_blocks_tabs_tabs" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_tabs_order_idx" ON "_reviews_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_tabs_parent_id_idx" ON "_reviews_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_tabs_path_idx" ON "_reviews_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_faq_items_order_idx" ON "_reviews_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_faq_items_parent_id_idx" ON "_reviews_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_faq_order_idx" ON "_reviews_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_faq_parent_id_idx" ON "_reviews_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_faq_path_idx" ON "_reviews_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_testimonials_items_order_idx" ON "_reviews_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_testimonials_items_parent_id_idx" ON "_reviews_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_testimonials_items_image_idx" ON "_reviews_v_blocks_testimonials_items" USING btree ("image_id");
  CREATE INDEX "_reviews_v_blocks_testimonials_order_idx" ON "_reviews_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_testimonials_parent_id_idx" ON "_reviews_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_testimonials_path_idx" ON "_reviews_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_pricing_plans_features_order_idx" ON "_reviews_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_pricing_plans_features_parent_id_idx" ON "_reviews_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_pricing_plans_order_idx" ON "_reviews_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_pricing_plans_parent_id_idx" ON "_reviews_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_pricing_order_idx" ON "_reviews_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_pricing_parent_id_idx" ON "_reviews_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_pricing_path_idx" ON "_reviews_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_cta_order_idx" ON "_reviews_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_cta_parent_id_idx" ON "_reviews_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_cta_path_idx" ON "_reviews_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_post_feed_order_idx" ON "_reviews_v_blocks_post_feed" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_post_feed_parent_id_idx" ON "_reviews_v_blocks_post_feed" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_post_feed_path_idx" ON "_reviews_v_blocks_post_feed" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_post_feed_category_idx" ON "_reviews_v_blocks_post_feed" USING btree ("category_id");
  CREATE INDEX "_reviews_v_blocks_contact_form_details_order_idx" ON "_reviews_v_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_contact_form_details_parent_id_idx" ON "_reviews_v_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_contact_form_order_idx" ON "_reviews_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_contact_form_parent_id_idx" ON "_reviews_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_contact_form_path_idx" ON "_reviews_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_reviews_v_blocks_contact_form_form_idx" ON "_reviews_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_reviews_v_blocks_html_order_idx" ON "_reviews_v_blocks_html" USING btree ("_order");
  CREATE INDEX "_reviews_v_blocks_html_parent_id_idx" ON "_reviews_v_blocks_html" USING btree ("_parent_id");
  CREATE INDEX "_reviews_v_blocks_html_path_idx" ON "_reviews_v_blocks_html" USING btree ("_path");
  CREATE INDEX "_reviews_v_rels_order_idx" ON "_reviews_v_rels" USING btree ("order");
  CREATE INDEX "_reviews_v_rels_parent_idx" ON "_reviews_v_rels" USING btree ("parent_id");
  CREATE INDEX "_reviews_v_rels_path_idx" ON "_reviews_v_rels" USING btree ("path");
  CREATE INDEX "_reviews_v_rels_pages_id_idx" ON "_reviews_v_rels" USING btree ("pages_id");
  CREATE INDEX "_reviews_v_rels_posts_id_idx" ON "_reviews_v_rels" USING btree ("posts_id");
  CREATE INDEX "_reviews_v_rels_guides_id_idx" ON "_reviews_v_rels" USING btree ("guides_id");
  CREATE INDEX "_reviews_v_rels_cases_id_idx" ON "_reviews_v_rels" USING btree ("cases_id");
  CREATE INDEX "_reviews_v_rels_updates_id_idx" ON "_reviews_v_rels" USING btree ("updates_id");
  CREATE INDEX "_reviews_v_rels_reviews_id_idx" ON "_reviews_v_rels" USING btree ("reviews_id");
  CREATE INDEX "_reviews_v_rels_categories_id_idx" ON "_reviews_v_rels" USING btree ("categories_id");
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_cases_fk" FOREIGN KEY ("cases_id") REFERENCES "public"."cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_updates_fk" FOREIGN KEY ("updates_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_rels_pages_id_idx" ON "posts_rels" USING btree ("pages_id");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_guides_id_idx" ON "posts_rels" USING btree ("guides_id");
  CREATE INDEX "posts_rels_cases_id_idx" ON "posts_rels" USING btree ("cases_id");
  CREATE INDEX "posts_rels_updates_id_idx" ON "posts_rels" USING btree ("updates_id");
  CREATE INDEX "posts_rels_reviews_id_idx" ON "posts_rels" USING btree ("reviews_id");
  CREATE INDEX "_posts_v_rels_pages_id_idx" ON "_posts_v_rels" USING btree ("pages_id");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_guides_id_idx" ON "_posts_v_rels" USING btree ("guides_id");
  CREATE INDEX "_posts_v_rels_cases_id_idx" ON "_posts_v_rels" USING btree ("cases_id");
  CREATE INDEX "_posts_v_rels_updates_id_idx" ON "_posts_v_rels" USING btree ("updates_id");
  CREATE INDEX "_posts_v_rels_reviews_id_idx" ON "_posts_v_rels" USING btree ("reviews_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cases_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cases_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "updates_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_updates_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reviews_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_button_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_button" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_divider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_gallery_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_video" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_tabs_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_pricing_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_pricing_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_pricing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_post_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_contact_form_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_contact_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_blocks_html" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reviews_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_heading" CASCADE;
  DROP TABLE "pages_blocks_text" CASCADE;
  DROP TABLE "pages_blocks_image" CASCADE;
  DROP TABLE "pages_blocks_button_buttons" CASCADE;
  DROP TABLE "pages_blocks_button" CASCADE;
  DROP TABLE "pages_blocks_quote" CASCADE;
  DROP TABLE "pages_blocks_spacer" CASCADE;
  DROP TABLE "pages_blocks_divider" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_columns_columns" CASCADE;
  DROP TABLE "pages_blocks_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_heading" CASCADE;
  DROP TABLE "_pages_v_blocks_text" CASCADE;
  DROP TABLE "_pages_v_blocks_image" CASCADE;
  DROP TABLE "_pages_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_button" CASCADE;
  DROP TABLE "_pages_v_blocks_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_spacer" CASCADE;
  DROP TABLE "_pages_v_blocks_divider" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_columns" CASCADE;
  DROP TABLE "posts_blocks_heading" CASCADE;
  DROP TABLE "posts_blocks_text" CASCADE;
  DROP TABLE "posts_blocks_image" CASCADE;
  DROP TABLE "posts_blocks_button_buttons" CASCADE;
  DROP TABLE "posts_blocks_button" CASCADE;
  DROP TABLE "posts_blocks_quote" CASCADE;
  DROP TABLE "posts_blocks_spacer" CASCADE;
  DROP TABLE "posts_blocks_divider" CASCADE;
  DROP TABLE "posts_blocks_gallery_images" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_video" CASCADE;
  DROP TABLE "posts_blocks_columns_columns" CASCADE;
  DROP TABLE "posts_blocks_columns" CASCADE;
  DROP TABLE "posts_blocks_hero_buttons" CASCADE;
  DROP TABLE "posts_blocks_hero" CASCADE;
  DROP TABLE "posts_blocks_rich_text" CASCADE;
  DROP TABLE "posts_blocks_image_text_bullets" CASCADE;
  DROP TABLE "posts_blocks_image_text" CASCADE;
  DROP TABLE "posts_blocks_feature_grid_items" CASCADE;
  DROP TABLE "posts_blocks_feature_grid" CASCADE;
  DROP TABLE "posts_blocks_steps_steps" CASCADE;
  DROP TABLE "posts_blocks_steps" CASCADE;
  DROP TABLE "posts_blocks_tabs_tabs" CASCADE;
  DROP TABLE "posts_blocks_tabs" CASCADE;
  DROP TABLE "posts_blocks_faq_items" CASCADE;
  DROP TABLE "posts_blocks_faq" CASCADE;
  DROP TABLE "posts_blocks_testimonials_items" CASCADE;
  DROP TABLE "posts_blocks_testimonials" CASCADE;
  DROP TABLE "posts_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "posts_blocks_pricing_plans" CASCADE;
  DROP TABLE "posts_blocks_pricing" CASCADE;
  DROP TABLE "posts_blocks_cta" CASCADE;
  DROP TABLE "posts_blocks_post_feed" CASCADE;
  DROP TABLE "posts_blocks_contact_form_details" CASCADE;
  DROP TABLE "posts_blocks_contact_form" CASCADE;
  DROP TABLE "posts_blocks_html" CASCADE;
  DROP TABLE "_posts_v_blocks_heading" CASCADE;
  DROP TABLE "_posts_v_blocks_text" CASCADE;
  DROP TABLE "_posts_v_blocks_image" CASCADE;
  DROP TABLE "_posts_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_posts_v_blocks_button" CASCADE;
  DROP TABLE "_posts_v_blocks_quote" CASCADE;
  DROP TABLE "_posts_v_blocks_spacer" CASCADE;
  DROP TABLE "_posts_v_blocks_divider" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_video" CASCADE;
  DROP TABLE "_posts_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_posts_v_blocks_columns" CASCADE;
  DROP TABLE "_posts_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_posts_v_blocks_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_rich_text" CASCADE;
  DROP TABLE "_posts_v_blocks_image_text_bullets" CASCADE;
  DROP TABLE "_posts_v_blocks_image_text" CASCADE;
  DROP TABLE "_posts_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_posts_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_posts_v_blocks_steps" CASCADE;
  DROP TABLE "_posts_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_posts_v_blocks_tabs" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_items" CASCADE;
  DROP TABLE "_posts_v_blocks_faq" CASCADE;
  DROP TABLE "_posts_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_posts_v_blocks_testimonials" CASCADE;
  DROP TABLE "_posts_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_posts_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_posts_v_blocks_pricing" CASCADE;
  DROP TABLE "_posts_v_blocks_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_post_feed" CASCADE;
  DROP TABLE "_posts_v_blocks_contact_form_details" CASCADE;
  DROP TABLE "_posts_v_blocks_contact_form" CASCADE;
  DROP TABLE "_posts_v_blocks_html" CASCADE;
  DROP TABLE "guides_blocks_heading" CASCADE;
  DROP TABLE "guides_blocks_text" CASCADE;
  DROP TABLE "guides_blocks_image" CASCADE;
  DROP TABLE "guides_blocks_button_buttons" CASCADE;
  DROP TABLE "guides_blocks_button" CASCADE;
  DROP TABLE "guides_blocks_quote" CASCADE;
  DROP TABLE "guides_blocks_spacer" CASCADE;
  DROP TABLE "guides_blocks_divider" CASCADE;
  DROP TABLE "guides_blocks_gallery_images" CASCADE;
  DROP TABLE "guides_blocks_gallery" CASCADE;
  DROP TABLE "guides_blocks_video" CASCADE;
  DROP TABLE "guides_blocks_columns_columns" CASCADE;
  DROP TABLE "guides_blocks_columns" CASCADE;
  DROP TABLE "guides_blocks_hero_buttons" CASCADE;
  DROP TABLE "guides_blocks_hero" CASCADE;
  DROP TABLE "guides_blocks_rich_text" CASCADE;
  DROP TABLE "guides_blocks_image_text_bullets" CASCADE;
  DROP TABLE "guides_blocks_image_text" CASCADE;
  DROP TABLE "guides_blocks_feature_grid_items" CASCADE;
  DROP TABLE "guides_blocks_feature_grid" CASCADE;
  DROP TABLE "guides_blocks_steps_steps" CASCADE;
  DROP TABLE "guides_blocks_steps" CASCADE;
  DROP TABLE "guides_blocks_tabs_tabs" CASCADE;
  DROP TABLE "guides_blocks_tabs" CASCADE;
  DROP TABLE "guides_blocks_faq_items" CASCADE;
  DROP TABLE "guides_blocks_faq" CASCADE;
  DROP TABLE "guides_blocks_testimonials_items" CASCADE;
  DROP TABLE "guides_blocks_testimonials" CASCADE;
  DROP TABLE "guides_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "guides_blocks_pricing_plans" CASCADE;
  DROP TABLE "guides_blocks_pricing" CASCADE;
  DROP TABLE "guides_blocks_cta" CASCADE;
  DROP TABLE "guides_blocks_post_feed" CASCADE;
  DROP TABLE "guides_blocks_contact_form_details" CASCADE;
  DROP TABLE "guides_blocks_contact_form" CASCADE;
  DROP TABLE "guides_blocks_html" CASCADE;
  DROP TABLE "guides_rels" CASCADE;
  DROP TABLE "_guides_v_blocks_heading" CASCADE;
  DROP TABLE "_guides_v_blocks_text" CASCADE;
  DROP TABLE "_guides_v_blocks_image" CASCADE;
  DROP TABLE "_guides_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_guides_v_blocks_button" CASCADE;
  DROP TABLE "_guides_v_blocks_quote" CASCADE;
  DROP TABLE "_guides_v_blocks_spacer" CASCADE;
  DROP TABLE "_guides_v_blocks_divider" CASCADE;
  DROP TABLE "_guides_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_guides_v_blocks_gallery" CASCADE;
  DROP TABLE "_guides_v_blocks_video" CASCADE;
  DROP TABLE "_guides_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_guides_v_blocks_columns" CASCADE;
  DROP TABLE "_guides_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_guides_v_blocks_hero" CASCADE;
  DROP TABLE "_guides_v_blocks_rich_text" CASCADE;
  DROP TABLE "_guides_v_blocks_image_text_bullets" CASCADE;
  DROP TABLE "_guides_v_blocks_image_text" CASCADE;
  DROP TABLE "_guides_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_guides_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_guides_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_guides_v_blocks_steps" CASCADE;
  DROP TABLE "_guides_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_guides_v_blocks_tabs" CASCADE;
  DROP TABLE "_guides_v_blocks_faq_items" CASCADE;
  DROP TABLE "_guides_v_blocks_faq" CASCADE;
  DROP TABLE "_guides_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_guides_v_blocks_testimonials" CASCADE;
  DROP TABLE "_guides_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_guides_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_guides_v_blocks_pricing" CASCADE;
  DROP TABLE "_guides_v_blocks_cta" CASCADE;
  DROP TABLE "_guides_v_blocks_post_feed" CASCADE;
  DROP TABLE "_guides_v_blocks_contact_form_details" CASCADE;
  DROP TABLE "_guides_v_blocks_contact_form" CASCADE;
  DROP TABLE "_guides_v_blocks_html" CASCADE;
  DROP TABLE "_guides_v_rels" CASCADE;
  DROP TABLE "cases_blocks_heading" CASCADE;
  DROP TABLE "cases_blocks_text" CASCADE;
  DROP TABLE "cases_blocks_image" CASCADE;
  DROP TABLE "cases_blocks_button_buttons" CASCADE;
  DROP TABLE "cases_blocks_button" CASCADE;
  DROP TABLE "cases_blocks_quote" CASCADE;
  DROP TABLE "cases_blocks_spacer" CASCADE;
  DROP TABLE "cases_blocks_divider" CASCADE;
  DROP TABLE "cases_blocks_gallery_images" CASCADE;
  DROP TABLE "cases_blocks_gallery" CASCADE;
  DROP TABLE "cases_blocks_video" CASCADE;
  DROP TABLE "cases_blocks_columns_columns" CASCADE;
  DROP TABLE "cases_blocks_columns" CASCADE;
  DROP TABLE "cases_blocks_hero_buttons" CASCADE;
  DROP TABLE "cases_blocks_hero" CASCADE;
  DROP TABLE "cases_blocks_rich_text" CASCADE;
  DROP TABLE "cases_blocks_image_text_bullets" CASCADE;
  DROP TABLE "cases_blocks_image_text" CASCADE;
  DROP TABLE "cases_blocks_feature_grid_items" CASCADE;
  DROP TABLE "cases_blocks_feature_grid" CASCADE;
  DROP TABLE "cases_blocks_steps_steps" CASCADE;
  DROP TABLE "cases_blocks_steps" CASCADE;
  DROP TABLE "cases_blocks_tabs_tabs" CASCADE;
  DROP TABLE "cases_blocks_tabs" CASCADE;
  DROP TABLE "cases_blocks_faq_items" CASCADE;
  DROP TABLE "cases_blocks_faq" CASCADE;
  DROP TABLE "cases_blocks_testimonials_items" CASCADE;
  DROP TABLE "cases_blocks_testimonials" CASCADE;
  DROP TABLE "cases_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "cases_blocks_pricing_plans" CASCADE;
  DROP TABLE "cases_blocks_pricing" CASCADE;
  DROP TABLE "cases_blocks_cta" CASCADE;
  DROP TABLE "cases_blocks_post_feed" CASCADE;
  DROP TABLE "cases_blocks_contact_form_details" CASCADE;
  DROP TABLE "cases_blocks_contact_form" CASCADE;
  DROP TABLE "cases_blocks_html" CASCADE;
  DROP TABLE "cases_rels" CASCADE;
  DROP TABLE "_cases_v_blocks_heading" CASCADE;
  DROP TABLE "_cases_v_blocks_text" CASCADE;
  DROP TABLE "_cases_v_blocks_image" CASCADE;
  DROP TABLE "_cases_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_cases_v_blocks_button" CASCADE;
  DROP TABLE "_cases_v_blocks_quote" CASCADE;
  DROP TABLE "_cases_v_blocks_spacer" CASCADE;
  DROP TABLE "_cases_v_blocks_divider" CASCADE;
  DROP TABLE "_cases_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_cases_v_blocks_gallery" CASCADE;
  DROP TABLE "_cases_v_blocks_video" CASCADE;
  DROP TABLE "_cases_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_cases_v_blocks_columns" CASCADE;
  DROP TABLE "_cases_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_cases_v_blocks_hero" CASCADE;
  DROP TABLE "_cases_v_blocks_rich_text" CASCADE;
  DROP TABLE "_cases_v_blocks_image_text_bullets" CASCADE;
  DROP TABLE "_cases_v_blocks_image_text" CASCADE;
  DROP TABLE "_cases_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_cases_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_cases_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_cases_v_blocks_steps" CASCADE;
  DROP TABLE "_cases_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_cases_v_blocks_tabs" CASCADE;
  DROP TABLE "_cases_v_blocks_faq_items" CASCADE;
  DROP TABLE "_cases_v_blocks_faq" CASCADE;
  DROP TABLE "_cases_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_cases_v_blocks_testimonials" CASCADE;
  DROP TABLE "_cases_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_cases_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_cases_v_blocks_pricing" CASCADE;
  DROP TABLE "_cases_v_blocks_cta" CASCADE;
  DROP TABLE "_cases_v_blocks_post_feed" CASCADE;
  DROP TABLE "_cases_v_blocks_contact_form_details" CASCADE;
  DROP TABLE "_cases_v_blocks_contact_form" CASCADE;
  DROP TABLE "_cases_v_blocks_html" CASCADE;
  DROP TABLE "_cases_v_rels" CASCADE;
  DROP TABLE "updates_blocks_heading" CASCADE;
  DROP TABLE "updates_blocks_text" CASCADE;
  DROP TABLE "updates_blocks_image" CASCADE;
  DROP TABLE "updates_blocks_button_buttons" CASCADE;
  DROP TABLE "updates_blocks_button" CASCADE;
  DROP TABLE "updates_blocks_quote" CASCADE;
  DROP TABLE "updates_blocks_spacer" CASCADE;
  DROP TABLE "updates_blocks_divider" CASCADE;
  DROP TABLE "updates_blocks_gallery_images" CASCADE;
  DROP TABLE "updates_blocks_gallery" CASCADE;
  DROP TABLE "updates_blocks_video" CASCADE;
  DROP TABLE "updates_blocks_columns_columns" CASCADE;
  DROP TABLE "updates_blocks_columns" CASCADE;
  DROP TABLE "updates_blocks_hero_buttons" CASCADE;
  DROP TABLE "updates_blocks_hero" CASCADE;
  DROP TABLE "updates_blocks_rich_text" CASCADE;
  DROP TABLE "updates_blocks_image_text_bullets" CASCADE;
  DROP TABLE "updates_blocks_image_text" CASCADE;
  DROP TABLE "updates_blocks_feature_grid_items" CASCADE;
  DROP TABLE "updates_blocks_feature_grid" CASCADE;
  DROP TABLE "updates_blocks_steps_steps" CASCADE;
  DROP TABLE "updates_blocks_steps" CASCADE;
  DROP TABLE "updates_blocks_tabs_tabs" CASCADE;
  DROP TABLE "updates_blocks_tabs" CASCADE;
  DROP TABLE "updates_blocks_faq_items" CASCADE;
  DROP TABLE "updates_blocks_faq" CASCADE;
  DROP TABLE "updates_blocks_testimonials_items" CASCADE;
  DROP TABLE "updates_blocks_testimonials" CASCADE;
  DROP TABLE "updates_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "updates_blocks_pricing_plans" CASCADE;
  DROP TABLE "updates_blocks_pricing" CASCADE;
  DROP TABLE "updates_blocks_cta" CASCADE;
  DROP TABLE "updates_blocks_post_feed" CASCADE;
  DROP TABLE "updates_blocks_contact_form_details" CASCADE;
  DROP TABLE "updates_blocks_contact_form" CASCADE;
  DROP TABLE "updates_blocks_html" CASCADE;
  DROP TABLE "updates_rels" CASCADE;
  DROP TABLE "_updates_v_blocks_heading" CASCADE;
  DROP TABLE "_updates_v_blocks_text" CASCADE;
  DROP TABLE "_updates_v_blocks_image" CASCADE;
  DROP TABLE "_updates_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_updates_v_blocks_button" CASCADE;
  DROP TABLE "_updates_v_blocks_quote" CASCADE;
  DROP TABLE "_updates_v_blocks_spacer" CASCADE;
  DROP TABLE "_updates_v_blocks_divider" CASCADE;
  DROP TABLE "_updates_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_updates_v_blocks_gallery" CASCADE;
  DROP TABLE "_updates_v_blocks_video" CASCADE;
  DROP TABLE "_updates_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_updates_v_blocks_columns" CASCADE;
  DROP TABLE "_updates_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_updates_v_blocks_hero" CASCADE;
  DROP TABLE "_updates_v_blocks_rich_text" CASCADE;
  DROP TABLE "_updates_v_blocks_image_text_bullets" CASCADE;
  DROP TABLE "_updates_v_blocks_image_text" CASCADE;
  DROP TABLE "_updates_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_updates_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_updates_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_updates_v_blocks_steps" CASCADE;
  DROP TABLE "_updates_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_updates_v_blocks_tabs" CASCADE;
  DROP TABLE "_updates_v_blocks_faq_items" CASCADE;
  DROP TABLE "_updates_v_blocks_faq" CASCADE;
  DROP TABLE "_updates_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_updates_v_blocks_testimonials" CASCADE;
  DROP TABLE "_updates_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_updates_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_updates_v_blocks_pricing" CASCADE;
  DROP TABLE "_updates_v_blocks_cta" CASCADE;
  DROP TABLE "_updates_v_blocks_post_feed" CASCADE;
  DROP TABLE "_updates_v_blocks_contact_form_details" CASCADE;
  DROP TABLE "_updates_v_blocks_contact_form" CASCADE;
  DROP TABLE "_updates_v_blocks_html" CASCADE;
  DROP TABLE "_updates_v_rels" CASCADE;
  DROP TABLE "reviews_blocks_heading" CASCADE;
  DROP TABLE "reviews_blocks_text" CASCADE;
  DROP TABLE "reviews_blocks_image" CASCADE;
  DROP TABLE "reviews_blocks_button_buttons" CASCADE;
  DROP TABLE "reviews_blocks_button" CASCADE;
  DROP TABLE "reviews_blocks_quote" CASCADE;
  DROP TABLE "reviews_blocks_spacer" CASCADE;
  DROP TABLE "reviews_blocks_divider" CASCADE;
  DROP TABLE "reviews_blocks_gallery_images" CASCADE;
  DROP TABLE "reviews_blocks_gallery" CASCADE;
  DROP TABLE "reviews_blocks_video" CASCADE;
  DROP TABLE "reviews_blocks_columns_columns" CASCADE;
  DROP TABLE "reviews_blocks_columns" CASCADE;
  DROP TABLE "reviews_blocks_hero_buttons" CASCADE;
  DROP TABLE "reviews_blocks_hero" CASCADE;
  DROP TABLE "reviews_blocks_rich_text" CASCADE;
  DROP TABLE "reviews_blocks_image_text_bullets" CASCADE;
  DROP TABLE "reviews_blocks_image_text" CASCADE;
  DROP TABLE "reviews_blocks_feature_grid_items" CASCADE;
  DROP TABLE "reviews_blocks_feature_grid" CASCADE;
  DROP TABLE "reviews_blocks_steps_steps" CASCADE;
  DROP TABLE "reviews_blocks_steps" CASCADE;
  DROP TABLE "reviews_blocks_tabs_tabs" CASCADE;
  DROP TABLE "reviews_blocks_tabs" CASCADE;
  DROP TABLE "reviews_blocks_faq_items" CASCADE;
  DROP TABLE "reviews_blocks_faq" CASCADE;
  DROP TABLE "reviews_blocks_testimonials_items" CASCADE;
  DROP TABLE "reviews_blocks_testimonials" CASCADE;
  DROP TABLE "reviews_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "reviews_blocks_pricing_plans" CASCADE;
  DROP TABLE "reviews_blocks_pricing" CASCADE;
  DROP TABLE "reviews_blocks_cta" CASCADE;
  DROP TABLE "reviews_blocks_post_feed" CASCADE;
  DROP TABLE "reviews_blocks_contact_form_details" CASCADE;
  DROP TABLE "reviews_blocks_contact_form" CASCADE;
  DROP TABLE "reviews_blocks_html" CASCADE;
  DROP TABLE "reviews_rels" CASCADE;
  DROP TABLE "_reviews_v_blocks_heading" CASCADE;
  DROP TABLE "_reviews_v_blocks_text" CASCADE;
  DROP TABLE "_reviews_v_blocks_image" CASCADE;
  DROP TABLE "_reviews_v_blocks_button_buttons" CASCADE;
  DROP TABLE "_reviews_v_blocks_button" CASCADE;
  DROP TABLE "_reviews_v_blocks_quote" CASCADE;
  DROP TABLE "_reviews_v_blocks_spacer" CASCADE;
  DROP TABLE "_reviews_v_blocks_divider" CASCADE;
  DROP TABLE "_reviews_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_reviews_v_blocks_gallery" CASCADE;
  DROP TABLE "_reviews_v_blocks_video" CASCADE;
  DROP TABLE "_reviews_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_reviews_v_blocks_columns" CASCADE;
  DROP TABLE "_reviews_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_reviews_v_blocks_hero" CASCADE;
  DROP TABLE "_reviews_v_blocks_rich_text" CASCADE;
  DROP TABLE "_reviews_v_blocks_image_text_bullets" CASCADE;
  DROP TABLE "_reviews_v_blocks_image_text" CASCADE;
  DROP TABLE "_reviews_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_reviews_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_reviews_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_reviews_v_blocks_steps" CASCADE;
  DROP TABLE "_reviews_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_reviews_v_blocks_tabs" CASCADE;
  DROP TABLE "_reviews_v_blocks_faq_items" CASCADE;
  DROP TABLE "_reviews_v_blocks_faq" CASCADE;
  DROP TABLE "_reviews_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_reviews_v_blocks_testimonials" CASCADE;
  DROP TABLE "_reviews_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_reviews_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_reviews_v_blocks_pricing" CASCADE;
  DROP TABLE "_reviews_v_blocks_cta" CASCADE;
  DROP TABLE "_reviews_v_blocks_post_feed" CASCADE;
  DROP TABLE "_reviews_v_blocks_contact_form_details" CASCADE;
  DROP TABLE "_reviews_v_blocks_contact_form" CASCADE;
  DROP TABLE "_reviews_v_blocks_html" CASCADE;
  DROP TABLE "_reviews_v_rels" CASCADE;
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_pages_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_posts_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_guides_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_cases_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_updates_fk";
  
  ALTER TABLE "posts_rels" DROP CONSTRAINT "posts_rels_reviews_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_pages_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_posts_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_guides_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_cases_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_updates_fk";
  
  ALTER TABLE "_posts_v_rels" DROP CONSTRAINT "_posts_v_rels_reviews_fk";
  
  DROP INDEX "posts_rels_pages_id_idx";
  DROP INDEX "posts_rels_posts_id_idx";
  DROP INDEX "posts_rels_guides_id_idx";
  DROP INDEX "posts_rels_cases_id_idx";
  DROP INDEX "posts_rels_updates_id_idx";
  DROP INDEX "posts_rels_reviews_id_idx";
  DROP INDEX "_posts_v_rels_pages_id_idx";
  DROP INDEX "_posts_v_rels_posts_id_idx";
  DROP INDEX "_posts_v_rels_guides_id_idx";
  DROP INDEX "_posts_v_rels_cases_id_idx";
  DROP INDEX "_posts_v_rels_updates_id_idx";
  DROP INDEX "_posts_v_rels_reviews_id_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_rich_text" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_feature_grid" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_steps" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_tabs" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_faq" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_testimonials" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_pricing" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_post_feed" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_contact_form" DROP COLUMN "style_anchor";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_padding_top";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_background";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_text_color";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_align";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_width";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_css_class";
  ALTER TABLE "pages_blocks_html" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_rich_text" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_feature_grid" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_steps" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_tabs" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_faq" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_testimonials" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_pricing" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_cta" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_post_feed" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_contact_form" DROP COLUMN "style_anchor";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_padding_top";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_padding_bottom";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_background";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_text_color";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_align";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_width";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_hide_mobile";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_hide_desktop";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_css_class";
  ALTER TABLE "_pages_v_blocks_html" DROP COLUMN "style_anchor";
  ALTER TABLE "posts_rels" DROP COLUMN "pages_id";
  ALTER TABLE "posts_rels" DROP COLUMN "posts_id";
  ALTER TABLE "posts_rels" DROP COLUMN "guides_id";
  ALTER TABLE "posts_rels" DROP COLUMN "cases_id";
  ALTER TABLE "posts_rels" DROP COLUMN "updates_id";
  ALTER TABLE "posts_rels" DROP COLUMN "reviews_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "pages_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "posts_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "guides_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "cases_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "updates_id";
  ALTER TABLE "_posts_v_rels" DROP COLUMN "reviews_id";
  ALTER TABLE "ai_settings" DROP COLUMN "providers";
  ALTER TABLE "ai_settings" DROP COLUMN "default_provider";
  ALTER TABLE "ai_settings" DROP COLUMN "hourly_limit";
  ALTER TABLE "ai_settings" DROP COLUMN "monthly_budget_usd";
  DROP TYPE "public"."enum_pages_blocks_heading_level";
  DROP TYPE "public"."enum_pages_blocks_heading_style_align";
  DROP TYPE "public"."enum_pages_blocks_heading_style_width";
  DROP TYPE "public"."enum_pages_blocks_text_style_align";
  DROP TYPE "public"."enum_pages_blocks_text_style_width";
  DROP TYPE "public"."enum_pages_blocks_image_style_align";
  DROP TYPE "public"."enum_pages_blocks_image_style_width";
  DROP TYPE "public"."enum_pages_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_pages_blocks_button_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_button_style_align";
  DROP TYPE "public"."enum_pages_blocks_button_style_width";
  DROP TYPE "public"."enum_pages_blocks_quote_style_align";
  DROP TYPE "public"."enum_pages_blocks_quote_style_width";
  DROP TYPE "public"."enum_pages_blocks_spacer_style_align";
  DROP TYPE "public"."enum_pages_blocks_spacer_style_width";
  DROP TYPE "public"."enum_pages_blocks_divider_look";
  DROP TYPE "public"."enum_pages_blocks_divider_style_align";
  DROP TYPE "public"."enum_pages_blocks_divider_style_width";
  DROP TYPE "public"."enum_pages_blocks_gallery_columns";
  DROP TYPE "public"."enum_pages_blocks_gallery_style_align";
  DROP TYPE "public"."enum_pages_blocks_gallery_style_width";
  DROP TYPE "public"."enum_pages_blocks_video_style_align";
  DROP TYPE "public"."enum_pages_blocks_video_style_width";
  DROP TYPE "public"."enum_pages_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_pages_blocks_columns_style_align";
  DROP TYPE "public"."enum_pages_blocks_columns_style_width";
  DROP TYPE "public"."enum_pages_blocks_hero_style_align";
  DROP TYPE "public"."enum_pages_blocks_hero_style_width";
  DROP TYPE "public"."enum_pages_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_pages_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_pages_blocks_image_text_style_align";
  DROP TYPE "public"."enum_pages_blocks_image_text_style_width";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_pages_blocks_steps_style_align";
  DROP TYPE "public"."enum_pages_blocks_steps_style_width";
  DROP TYPE "public"."enum_pages_blocks_tabs_style_align";
  DROP TYPE "public"."enum_pages_blocks_tabs_style_width";
  DROP TYPE "public"."enum_pages_blocks_faq_style_align";
  DROP TYPE "public"."enum_pages_blocks_faq_style_width";
  DROP TYPE "public"."enum_pages_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_pages_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_pages_blocks_pricing_style_align";
  DROP TYPE "public"."enum_pages_blocks_pricing_style_width";
  DROP TYPE "public"."enum_pages_blocks_cta_style_align";
  DROP TYPE "public"."enum_pages_blocks_cta_style_width";
  DROP TYPE "public"."enum_pages_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_pages_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_pages_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_pages_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_pages_blocks_html_style_align";
  DROP TYPE "public"."enum_pages_blocks_html_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_heading_level";
  DROP TYPE "public"."enum__pages_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_text_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_text_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_image_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_image_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_button_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_button_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_divider_look";
  DROP TYPE "public"."enum__pages_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_video_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_video_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__pages_v_blocks_html_style_align";
  DROP TYPE "public"."enum__pages_v_blocks_html_style_width";
  DROP TYPE "public"."enum_posts_blocks_heading_level";
  DROP TYPE "public"."enum_posts_blocks_heading_style_align";
  DROP TYPE "public"."enum_posts_blocks_heading_style_width";
  DROP TYPE "public"."enum_posts_blocks_text_style_align";
  DROP TYPE "public"."enum_posts_blocks_text_style_width";
  DROP TYPE "public"."enum_posts_blocks_image_style_align";
  DROP TYPE "public"."enum_posts_blocks_image_style_width";
  DROP TYPE "public"."enum_posts_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_posts_blocks_button_buttons_style";
  DROP TYPE "public"."enum_posts_blocks_button_style_align";
  DROP TYPE "public"."enum_posts_blocks_button_style_width";
  DROP TYPE "public"."enum_posts_blocks_quote_style_align";
  DROP TYPE "public"."enum_posts_blocks_quote_style_width";
  DROP TYPE "public"."enum_posts_blocks_spacer_style_align";
  DROP TYPE "public"."enum_posts_blocks_spacer_style_width";
  DROP TYPE "public"."enum_posts_blocks_divider_look";
  DROP TYPE "public"."enum_posts_blocks_divider_style_align";
  DROP TYPE "public"."enum_posts_blocks_divider_style_width";
  DROP TYPE "public"."enum_posts_blocks_gallery_columns";
  DROP TYPE "public"."enum_posts_blocks_gallery_style_align";
  DROP TYPE "public"."enum_posts_blocks_gallery_style_width";
  DROP TYPE "public"."enum_posts_blocks_video_style_align";
  DROP TYPE "public"."enum_posts_blocks_video_style_width";
  DROP TYPE "public"."enum_posts_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_posts_blocks_columns_style_align";
  DROP TYPE "public"."enum_posts_blocks_columns_style_width";
  DROP TYPE "public"."enum_posts_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_posts_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_posts_blocks_hero_align";
  DROP TYPE "public"."enum_posts_blocks_hero_style_align";
  DROP TYPE "public"."enum_posts_blocks_hero_style_width";
  DROP TYPE "public"."enum_posts_blocks_rich_text_width";
  DROP TYPE "public"."enum_posts_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_posts_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_posts_blocks_image_text_image_position";
  DROP TYPE "public"."enum_posts_blocks_image_text_cta_type";
  DROP TYPE "public"."enum_posts_blocks_image_text_style_align";
  DROP TYPE "public"."enum_posts_blocks_image_text_style_width";
  DROP TYPE "public"."enum_posts_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_posts_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_posts_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_posts_blocks_steps_style_align";
  DROP TYPE "public"."enum_posts_blocks_steps_style_width";
  DROP TYPE "public"."enum_posts_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum_posts_blocks_tabs_style_align";
  DROP TYPE "public"."enum_posts_blocks_tabs_style_width";
  DROP TYPE "public"."enum_posts_blocks_faq_style_align";
  DROP TYPE "public"."enum_posts_blocks_faq_style_width";
  DROP TYPE "public"."enum_posts_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_posts_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_posts_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum_posts_blocks_pricing_style_align";
  DROP TYPE "public"."enum_posts_blocks_pricing_style_width";
  DROP TYPE "public"."enum_posts_blocks_cta_cta_type";
  DROP TYPE "public"."enum_posts_blocks_cta_tone";
  DROP TYPE "public"."enum_posts_blocks_cta_style_align";
  DROP TYPE "public"."enum_posts_blocks_cta_style_width";
  DROP TYPE "public"."enum_posts_blocks_post_feed_source";
  DROP TYPE "public"."enum_posts_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_posts_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_posts_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_posts_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_posts_blocks_html_style_align";
  DROP TYPE "public"."enum_posts_blocks_html_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_heading_level";
  DROP TYPE "public"."enum__posts_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_text_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_text_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_image_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_image_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__posts_v_blocks_button_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_button_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_divider_look";
  DROP TYPE "public"."enum__posts_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_video_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_video_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__posts_v_blocks_hero_align";
  DROP TYPE "public"."enum__posts_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__posts_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_image_text_image_position";
  DROP TYPE "public"."enum__posts_v_blocks_image_text_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_feature_grid_columns";
  DROP TYPE "public"."enum__posts_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_cta_cta_type";
  DROP TYPE "public"."enum__posts_v_blocks_cta_tone";
  DROP TYPE "public"."enum__posts_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_post_feed_source";
  DROP TYPE "public"."enum__posts_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__posts_v_blocks_html_style_align";
  DROP TYPE "public"."enum__posts_v_blocks_html_style_width";
  DROP TYPE "public"."enum_guides_blocks_heading_level";
  DROP TYPE "public"."enum_guides_blocks_heading_style_align";
  DROP TYPE "public"."enum_guides_blocks_heading_style_width";
  DROP TYPE "public"."enum_guides_blocks_text_style_align";
  DROP TYPE "public"."enum_guides_blocks_text_style_width";
  DROP TYPE "public"."enum_guides_blocks_image_style_align";
  DROP TYPE "public"."enum_guides_blocks_image_style_width";
  DROP TYPE "public"."enum_guides_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_guides_blocks_button_buttons_style";
  DROP TYPE "public"."enum_guides_blocks_button_style_align";
  DROP TYPE "public"."enum_guides_blocks_button_style_width";
  DROP TYPE "public"."enum_guides_blocks_quote_style_align";
  DROP TYPE "public"."enum_guides_blocks_quote_style_width";
  DROP TYPE "public"."enum_guides_blocks_spacer_style_align";
  DROP TYPE "public"."enum_guides_blocks_spacer_style_width";
  DROP TYPE "public"."enum_guides_blocks_divider_look";
  DROP TYPE "public"."enum_guides_blocks_divider_style_align";
  DROP TYPE "public"."enum_guides_blocks_divider_style_width";
  DROP TYPE "public"."enum_guides_blocks_gallery_columns";
  DROP TYPE "public"."enum_guides_blocks_gallery_style_align";
  DROP TYPE "public"."enum_guides_blocks_gallery_style_width";
  DROP TYPE "public"."enum_guides_blocks_video_style_align";
  DROP TYPE "public"."enum_guides_blocks_video_style_width";
  DROP TYPE "public"."enum_guides_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_guides_blocks_columns_style_align";
  DROP TYPE "public"."enum_guides_blocks_columns_style_width";
  DROP TYPE "public"."enum_guides_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_guides_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_guides_blocks_hero_align";
  DROP TYPE "public"."enum_guides_blocks_hero_style_align";
  DROP TYPE "public"."enum_guides_blocks_hero_style_width";
  DROP TYPE "public"."enum_guides_blocks_rich_text_width";
  DROP TYPE "public"."enum_guides_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_guides_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_guides_blocks_image_text_image_position";
  DROP TYPE "public"."enum_guides_blocks_image_text_cta_type";
  DROP TYPE "public"."enum_guides_blocks_image_text_style_align";
  DROP TYPE "public"."enum_guides_blocks_image_text_style_width";
  DROP TYPE "public"."enum_guides_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_guides_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_guides_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_guides_blocks_steps_style_align";
  DROP TYPE "public"."enum_guides_blocks_steps_style_width";
  DROP TYPE "public"."enum_guides_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum_guides_blocks_tabs_style_align";
  DROP TYPE "public"."enum_guides_blocks_tabs_style_width";
  DROP TYPE "public"."enum_guides_blocks_faq_style_align";
  DROP TYPE "public"."enum_guides_blocks_faq_style_width";
  DROP TYPE "public"."enum_guides_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_guides_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_guides_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum_guides_blocks_pricing_style_align";
  DROP TYPE "public"."enum_guides_blocks_pricing_style_width";
  DROP TYPE "public"."enum_guides_blocks_cta_cta_type";
  DROP TYPE "public"."enum_guides_blocks_cta_tone";
  DROP TYPE "public"."enum_guides_blocks_cta_style_align";
  DROP TYPE "public"."enum_guides_blocks_cta_style_width";
  DROP TYPE "public"."enum_guides_blocks_post_feed_source";
  DROP TYPE "public"."enum_guides_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_guides_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_guides_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_guides_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_guides_blocks_html_style_align";
  DROP TYPE "public"."enum_guides_blocks_html_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_heading_level";
  DROP TYPE "public"."enum__guides_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_text_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_text_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_image_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_image_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__guides_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__guides_v_blocks_button_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_button_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_divider_look";
  DROP TYPE "public"."enum__guides_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__guides_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_video_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_video_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__guides_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__guides_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__guides_v_blocks_hero_align";
  DROP TYPE "public"."enum__guides_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__guides_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_image_text_image_position";
  DROP TYPE "public"."enum__guides_v_blocks_image_text_cta_type";
  DROP TYPE "public"."enum__guides_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_feature_grid_columns";
  DROP TYPE "public"."enum__guides_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum__guides_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum__guides_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_cta_cta_type";
  DROP TYPE "public"."enum__guides_v_blocks_cta_tone";
  DROP TYPE "public"."enum__guides_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_post_feed_source";
  DROP TYPE "public"."enum__guides_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__guides_v_blocks_html_style_align";
  DROP TYPE "public"."enum__guides_v_blocks_html_style_width";
  DROP TYPE "public"."enum_cases_blocks_heading_level";
  DROP TYPE "public"."enum_cases_blocks_heading_style_align";
  DROP TYPE "public"."enum_cases_blocks_heading_style_width";
  DROP TYPE "public"."enum_cases_blocks_text_style_align";
  DROP TYPE "public"."enum_cases_blocks_text_style_width";
  DROP TYPE "public"."enum_cases_blocks_image_style_align";
  DROP TYPE "public"."enum_cases_blocks_image_style_width";
  DROP TYPE "public"."enum_cases_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_cases_blocks_button_buttons_style";
  DROP TYPE "public"."enum_cases_blocks_button_style_align";
  DROP TYPE "public"."enum_cases_blocks_button_style_width";
  DROP TYPE "public"."enum_cases_blocks_quote_style_align";
  DROP TYPE "public"."enum_cases_blocks_quote_style_width";
  DROP TYPE "public"."enum_cases_blocks_spacer_style_align";
  DROP TYPE "public"."enum_cases_blocks_spacer_style_width";
  DROP TYPE "public"."enum_cases_blocks_divider_look";
  DROP TYPE "public"."enum_cases_blocks_divider_style_align";
  DROP TYPE "public"."enum_cases_blocks_divider_style_width";
  DROP TYPE "public"."enum_cases_blocks_gallery_columns";
  DROP TYPE "public"."enum_cases_blocks_gallery_style_align";
  DROP TYPE "public"."enum_cases_blocks_gallery_style_width";
  DROP TYPE "public"."enum_cases_blocks_video_style_align";
  DROP TYPE "public"."enum_cases_blocks_video_style_width";
  DROP TYPE "public"."enum_cases_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_cases_blocks_columns_style_align";
  DROP TYPE "public"."enum_cases_blocks_columns_style_width";
  DROP TYPE "public"."enum_cases_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_cases_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_cases_blocks_hero_align";
  DROP TYPE "public"."enum_cases_blocks_hero_style_align";
  DROP TYPE "public"."enum_cases_blocks_hero_style_width";
  DROP TYPE "public"."enum_cases_blocks_rich_text_width";
  DROP TYPE "public"."enum_cases_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_cases_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_cases_blocks_image_text_image_position";
  DROP TYPE "public"."enum_cases_blocks_image_text_cta_type";
  DROP TYPE "public"."enum_cases_blocks_image_text_style_align";
  DROP TYPE "public"."enum_cases_blocks_image_text_style_width";
  DROP TYPE "public"."enum_cases_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_cases_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_cases_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_cases_blocks_steps_style_align";
  DROP TYPE "public"."enum_cases_blocks_steps_style_width";
  DROP TYPE "public"."enum_cases_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum_cases_blocks_tabs_style_align";
  DROP TYPE "public"."enum_cases_blocks_tabs_style_width";
  DROP TYPE "public"."enum_cases_blocks_faq_style_align";
  DROP TYPE "public"."enum_cases_blocks_faq_style_width";
  DROP TYPE "public"."enum_cases_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_cases_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_cases_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum_cases_blocks_pricing_style_align";
  DROP TYPE "public"."enum_cases_blocks_pricing_style_width";
  DROP TYPE "public"."enum_cases_blocks_cta_cta_type";
  DROP TYPE "public"."enum_cases_blocks_cta_tone";
  DROP TYPE "public"."enum_cases_blocks_cta_style_align";
  DROP TYPE "public"."enum_cases_blocks_cta_style_width";
  DROP TYPE "public"."enum_cases_blocks_post_feed_source";
  DROP TYPE "public"."enum_cases_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_cases_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_cases_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_cases_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_cases_blocks_html_style_align";
  DROP TYPE "public"."enum_cases_blocks_html_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_heading_level";
  DROP TYPE "public"."enum__cases_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_text_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_text_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_image_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_image_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__cases_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__cases_v_blocks_button_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_button_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_divider_look";
  DROP TYPE "public"."enum__cases_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__cases_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_video_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_video_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__cases_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__cases_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__cases_v_blocks_hero_align";
  DROP TYPE "public"."enum__cases_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__cases_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_image_text_image_position";
  DROP TYPE "public"."enum__cases_v_blocks_image_text_cta_type";
  DROP TYPE "public"."enum__cases_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_feature_grid_columns";
  DROP TYPE "public"."enum__cases_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum__cases_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum__cases_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_cta_cta_type";
  DROP TYPE "public"."enum__cases_v_blocks_cta_tone";
  DROP TYPE "public"."enum__cases_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_post_feed_source";
  DROP TYPE "public"."enum__cases_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__cases_v_blocks_html_style_align";
  DROP TYPE "public"."enum__cases_v_blocks_html_style_width";
  DROP TYPE "public"."enum_updates_blocks_heading_level";
  DROP TYPE "public"."enum_updates_blocks_heading_style_align";
  DROP TYPE "public"."enum_updates_blocks_heading_style_width";
  DROP TYPE "public"."enum_updates_blocks_text_style_align";
  DROP TYPE "public"."enum_updates_blocks_text_style_width";
  DROP TYPE "public"."enum_updates_blocks_image_style_align";
  DROP TYPE "public"."enum_updates_blocks_image_style_width";
  DROP TYPE "public"."enum_updates_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_updates_blocks_button_buttons_style";
  DROP TYPE "public"."enum_updates_blocks_button_style_align";
  DROP TYPE "public"."enum_updates_blocks_button_style_width";
  DROP TYPE "public"."enum_updates_blocks_quote_style_align";
  DROP TYPE "public"."enum_updates_blocks_quote_style_width";
  DROP TYPE "public"."enum_updates_blocks_spacer_style_align";
  DROP TYPE "public"."enum_updates_blocks_spacer_style_width";
  DROP TYPE "public"."enum_updates_blocks_divider_look";
  DROP TYPE "public"."enum_updates_blocks_divider_style_align";
  DROP TYPE "public"."enum_updates_blocks_divider_style_width";
  DROP TYPE "public"."enum_updates_blocks_gallery_columns";
  DROP TYPE "public"."enum_updates_blocks_gallery_style_align";
  DROP TYPE "public"."enum_updates_blocks_gallery_style_width";
  DROP TYPE "public"."enum_updates_blocks_video_style_align";
  DROP TYPE "public"."enum_updates_blocks_video_style_width";
  DROP TYPE "public"."enum_updates_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_updates_blocks_columns_style_align";
  DROP TYPE "public"."enum_updates_blocks_columns_style_width";
  DROP TYPE "public"."enum_updates_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_updates_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_updates_blocks_hero_align";
  DROP TYPE "public"."enum_updates_blocks_hero_style_align";
  DROP TYPE "public"."enum_updates_blocks_hero_style_width";
  DROP TYPE "public"."enum_updates_blocks_rich_text_width";
  DROP TYPE "public"."enum_updates_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_updates_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_updates_blocks_image_text_image_position";
  DROP TYPE "public"."enum_updates_blocks_image_text_cta_type";
  DROP TYPE "public"."enum_updates_blocks_image_text_style_align";
  DROP TYPE "public"."enum_updates_blocks_image_text_style_width";
  DROP TYPE "public"."enum_updates_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_updates_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_updates_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_updates_blocks_steps_style_align";
  DROP TYPE "public"."enum_updates_blocks_steps_style_width";
  DROP TYPE "public"."enum_updates_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum_updates_blocks_tabs_style_align";
  DROP TYPE "public"."enum_updates_blocks_tabs_style_width";
  DROP TYPE "public"."enum_updates_blocks_faq_style_align";
  DROP TYPE "public"."enum_updates_blocks_faq_style_width";
  DROP TYPE "public"."enum_updates_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_updates_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_updates_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum_updates_blocks_pricing_style_align";
  DROP TYPE "public"."enum_updates_blocks_pricing_style_width";
  DROP TYPE "public"."enum_updates_blocks_cta_cta_type";
  DROP TYPE "public"."enum_updates_blocks_cta_tone";
  DROP TYPE "public"."enum_updates_blocks_cta_style_align";
  DROP TYPE "public"."enum_updates_blocks_cta_style_width";
  DROP TYPE "public"."enum_updates_blocks_post_feed_source";
  DROP TYPE "public"."enum_updates_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_updates_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_updates_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_updates_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_updates_blocks_html_style_align";
  DROP TYPE "public"."enum_updates_blocks_html_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_heading_level";
  DROP TYPE "public"."enum__updates_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_text_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_text_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_image_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_image_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__updates_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__updates_v_blocks_button_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_button_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_divider_look";
  DROP TYPE "public"."enum__updates_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__updates_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_video_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_video_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__updates_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__updates_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__updates_v_blocks_hero_align";
  DROP TYPE "public"."enum__updates_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__updates_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_image_text_image_position";
  DROP TYPE "public"."enum__updates_v_blocks_image_text_cta_type";
  DROP TYPE "public"."enum__updates_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_feature_grid_columns";
  DROP TYPE "public"."enum__updates_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum__updates_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum__updates_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_cta_cta_type";
  DROP TYPE "public"."enum__updates_v_blocks_cta_tone";
  DROP TYPE "public"."enum__updates_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_post_feed_source";
  DROP TYPE "public"."enum__updates_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__updates_v_blocks_html_style_align";
  DROP TYPE "public"."enum__updates_v_blocks_html_style_width";
  DROP TYPE "public"."enum_reviews_blocks_heading_level";
  DROP TYPE "public"."enum_reviews_blocks_heading_style_align";
  DROP TYPE "public"."enum_reviews_blocks_heading_style_width";
  DROP TYPE "public"."enum_reviews_blocks_text_style_align";
  DROP TYPE "public"."enum_reviews_blocks_text_style_width";
  DROP TYPE "public"."enum_reviews_blocks_image_style_align";
  DROP TYPE "public"."enum_reviews_blocks_image_style_width";
  DROP TYPE "public"."enum_reviews_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum_reviews_blocks_button_buttons_style";
  DROP TYPE "public"."enum_reviews_blocks_button_style_align";
  DROP TYPE "public"."enum_reviews_blocks_button_style_width";
  DROP TYPE "public"."enum_reviews_blocks_quote_style_align";
  DROP TYPE "public"."enum_reviews_blocks_quote_style_width";
  DROP TYPE "public"."enum_reviews_blocks_spacer_style_align";
  DROP TYPE "public"."enum_reviews_blocks_spacer_style_width";
  DROP TYPE "public"."enum_reviews_blocks_divider_look";
  DROP TYPE "public"."enum_reviews_blocks_divider_style_align";
  DROP TYPE "public"."enum_reviews_blocks_divider_style_width";
  DROP TYPE "public"."enum_reviews_blocks_gallery_columns";
  DROP TYPE "public"."enum_reviews_blocks_gallery_style_align";
  DROP TYPE "public"."enum_reviews_blocks_gallery_style_width";
  DROP TYPE "public"."enum_reviews_blocks_video_style_align";
  DROP TYPE "public"."enum_reviews_blocks_video_style_width";
  DROP TYPE "public"."enum_reviews_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum_reviews_blocks_columns_style_align";
  DROP TYPE "public"."enum_reviews_blocks_columns_style_width";
  DROP TYPE "public"."enum_reviews_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_reviews_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_reviews_blocks_hero_align";
  DROP TYPE "public"."enum_reviews_blocks_hero_style_align";
  DROP TYPE "public"."enum_reviews_blocks_hero_style_width";
  DROP TYPE "public"."enum_reviews_blocks_rich_text_width";
  DROP TYPE "public"."enum_reviews_blocks_rich_text_style_align";
  DROP TYPE "public"."enum_reviews_blocks_rich_text_style_width";
  DROP TYPE "public"."enum_reviews_blocks_image_text_image_position";
  DROP TYPE "public"."enum_reviews_blocks_image_text_cta_type";
  DROP TYPE "public"."enum_reviews_blocks_image_text_style_align";
  DROP TYPE "public"."enum_reviews_blocks_image_text_style_width";
  DROP TYPE "public"."enum_reviews_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_reviews_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum_reviews_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum_reviews_blocks_steps_style_align";
  DROP TYPE "public"."enum_reviews_blocks_steps_style_width";
  DROP TYPE "public"."enum_reviews_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum_reviews_blocks_tabs_style_align";
  DROP TYPE "public"."enum_reviews_blocks_tabs_style_width";
  DROP TYPE "public"."enum_reviews_blocks_faq_style_align";
  DROP TYPE "public"."enum_reviews_blocks_faq_style_width";
  DROP TYPE "public"."enum_reviews_blocks_testimonials_style_align";
  DROP TYPE "public"."enum_reviews_blocks_testimonials_style_width";
  DROP TYPE "public"."enum_reviews_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum_reviews_blocks_pricing_style_align";
  DROP TYPE "public"."enum_reviews_blocks_pricing_style_width";
  DROP TYPE "public"."enum_reviews_blocks_cta_cta_type";
  DROP TYPE "public"."enum_reviews_blocks_cta_tone";
  DROP TYPE "public"."enum_reviews_blocks_cta_style_align";
  DROP TYPE "public"."enum_reviews_blocks_cta_style_width";
  DROP TYPE "public"."enum_reviews_blocks_post_feed_source";
  DROP TYPE "public"."enum_reviews_blocks_post_feed_style_align";
  DROP TYPE "public"."enum_reviews_blocks_post_feed_style_width";
  DROP TYPE "public"."enum_reviews_blocks_contact_form_style_align";
  DROP TYPE "public"."enum_reviews_blocks_contact_form_style_width";
  DROP TYPE "public"."enum_reviews_blocks_html_style_align";
  DROP TYPE "public"."enum_reviews_blocks_html_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_heading_level";
  DROP TYPE "public"."enum__reviews_v_blocks_heading_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_heading_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_text_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_text_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_image_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_image_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_button_buttons_link_type";
  DROP TYPE "public"."enum__reviews_v_blocks_button_buttons_style";
  DROP TYPE "public"."enum__reviews_v_blocks_button_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_button_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_quote_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_quote_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_spacer_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_spacer_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_divider_look";
  DROP TYPE "public"."enum__reviews_v_blocks_divider_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_divider_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__reviews_v_blocks_gallery_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_gallery_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_video_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_video_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_columns_columns_link_type";
  DROP TYPE "public"."enum__reviews_v_blocks_columns_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_columns_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__reviews_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__reviews_v_blocks_hero_align";
  DROP TYPE "public"."enum__reviews_v_blocks_hero_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_hero_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__reviews_v_blocks_rich_text_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_rich_text_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_image_text_image_position";
  DROP TYPE "public"."enum__reviews_v_blocks_image_text_cta_type";
  DROP TYPE "public"."enum__reviews_v_blocks_image_text_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_image_text_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_feature_grid_columns";
  DROP TYPE "public"."enum__reviews_v_blocks_feature_grid_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_feature_grid_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_steps_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_steps_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_tabs_tabs_cta_type";
  DROP TYPE "public"."enum__reviews_v_blocks_tabs_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_tabs_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_faq_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_faq_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_testimonials_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_testimonials_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_pricing_plans_cta_type";
  DROP TYPE "public"."enum__reviews_v_blocks_pricing_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_pricing_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_cta_cta_type";
  DROP TYPE "public"."enum__reviews_v_blocks_cta_tone";
  DROP TYPE "public"."enum__reviews_v_blocks_cta_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_cta_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_post_feed_source";
  DROP TYPE "public"."enum__reviews_v_blocks_post_feed_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_post_feed_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_contact_form_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_contact_form_style_width";
  DROP TYPE "public"."enum__reviews_v_blocks_html_style_align";
  DROP TYPE "public"."enum__reviews_v_blocks_html_style_width";`)
}
