CREATE TABLE public.booking_requests (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), full_name text NOT NULL, email text NOT NULL, phone text NOT NULL, service text NOT NULL, preferred_date date NOT NULL, preferred_time text NOT NULL, location text NOT NULL, project_description text NOT NULL);
GRANT INSERT ON public.booking_requests TO anon, authenticated;
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit consultations" ON public.booking_requests FOR INSERT TO anon, authenticated WITH CHECK (length(full_name) BETWEEN 2 AND 120 AND length(email) BETWEEN 3 AND 254 AND length(phone) BETWEEN 5 AND 40 AND length(service) BETWEEN 3 AND 100 AND length(location) BETWEEN 2 AND 200 AND length(project_description) BETWEEN 10 AND 5000);
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);