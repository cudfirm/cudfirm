-- CUDFIRM 021 — Portfolio: remove the retired mobile screenshot column.
-- OPTIONAL and NOT run automatically. The site and dashboard no longer read or write
-- portfolio_projects.mobile_image_url (added by 020_portfolio_mobile_image.sql), so the column is
-- harmless if you leave it. Run this in the Supabase SQL editor only if you want it gone for good
-- (this permanently deletes any saved mobile screenshot links).
alter table public.portfolio_projects drop column if exists mobile_image_url;
