CREATE TABLE public.project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  source text NOT NULL DEFAULT 'contact',
  name text NOT NULL,
  company text,
  email text NOT NULL,
  scopes text[] NOT NULL DEFAULT '{}',
  budget text,
  timeline text,
  details text
);

GRANT ALL ON public.project_inquiries TO service_role;

ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;
-- No policies for anon/authenticated: only server code (service role) can insert or read.