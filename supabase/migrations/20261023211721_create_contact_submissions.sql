/*
# Create contact submissions

1. New Tables
- `contact_submissions` stores enquiries submitted through the public contact page.
- `id` is the generated record identifier.
- `full_name`, `work_email`, `organization`, `inquiry_type`, `subject`, and `message` capture the enquiry.
- `created_at` records when the enquiry was submitted.

2. Security
- Row level security is enabled.
- Anonymous and authenticated visitors may insert enquiries so the public form works without an account.
- No read, update, or delete access is exposed to the browser.

3. Notes
- Contact details shown in the website remain intentionally limited to the verified information provided in the brief.
*/

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  work_email text NOT NULL,
  organization text,
  inquiry_type text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact enquiries" ON public.contact_submissions;
CREATE POLICY "Public can submit contact enquiries"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 160
    AND work_email ~* '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'
    AND char_length(message) BETWEEN 10 AND 5000
    AND char_length(inquiry_type) BETWEEN 2 AND 100
  );