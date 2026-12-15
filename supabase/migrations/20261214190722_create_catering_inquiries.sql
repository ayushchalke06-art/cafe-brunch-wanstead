/*
# Create catering_inquiries table

1. New Tables
- `catering_inquiries` — quote requests submitted by London offices and event planners through the Roni's Breakfast & Brunch website.
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — contact name
  - `email` (text, not null) — reply-to email
  - `phone` (text, nullable) — optional contact number
  - `event_date` (date, not null) — requested catering date
  - `guest_count` (integer, not null) — approximate number of guests
  - `menu_type` (text, not null) — selected menu type (e.g. Office Breakfast Boxes, Corporate Lunch Platters)
  - `message` (text, nullable) — additional details
  - `status` (text, not null, default 'new') — admin tracking status
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `catering_inquiries`.
- Public visitors may INSERT only (submit an inquiry) — no SELECT, so one visitor can never read, edit, or delete another's inquiry.
- `service_role` is granted SELECT, UPDATE, DELETE so the restaurant (via server-side tooling with the service key) can review and manage inquiries.

3. Notes
- Single-tenant site with no sign-in: policies target `anon, authenticated` for the insert path only.
- Column-restricted INSERT grant: only the fields the form actually submits.
*/

CREATE TABLE IF NOT EXISTS catering_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  event_date date NOT NULL,
  guest_count integer NOT NULL,
  menu_type text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE catering_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, event_date, guest_count, menu_type, message) ON catering_inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON catering_inquiries TO service_role;

DROP POLICY IF EXISTS "anyone_can_submit_inquiry" ON catering_inquiries;
CREATE POLICY "anyone_can_submit_inquiry"
ON catering_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
