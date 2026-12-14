-- Grant schema and table access to anon and authenticated roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT ALL ON TABLE public.todos TO anon, authenticated;
GRANT ALL ON TABLE public.roadside_requests TO anon, authenticated;
GRANT ALL ON TABLE public.fleet_inquiries TO anon, authenticated;
GRANT ALL ON TABLE public.contact_messages TO anon, authenticated;

-- Ensure default privileges for any future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;
