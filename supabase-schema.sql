-- ==============================================================================
-- SINGH TRUCK & TRAILER REPAIR - SUPABASE DATABASE SCHEMA
-- Run this script in the Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ROADSIDE ASSISTANCE REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.roadside_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    customer_name TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    company_name TEXT,
    truck_trailer_type TEXT NOT NULL,
    truck_make_model TEXT NOT NULL,
    unit_number TEXT,
    breakdown_location TEXT NOT NULL,
    highway TEXT,
    mile_marker TEXT,
    repair_type TEXT NOT NULL,
    description TEXT NOT NULL,
    photo_url TEXT,
    preferred_contact_method TEXT DEFAULT 'phone',
    latitude NUMERIC(10, 7),
    longitude NUMERIC(10, 7),
    status TEXT DEFAULT 'New Request' CHECK (status IN ('New Request', 'Contacted', 'Service Confirmed', 'In Progress', 'Completed', 'Cancelled')),
    admin_notes TEXT
);

-- 2. FLEET SERVICES INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.fleet_inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    company_name TEXT NOT NULL,
    contact_person TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    email_address TEXT NOT NULL,
    fleet_size TEXT NOT NULL,
    vehicle_types TEXT,
    services_required TEXT[],
    additional_requirements TEXT,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'In Progress', 'Closed')),
    admin_notes TEXT
);

-- 3. GENERAL CONTACT INQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Replied', 'Archived'))
);

-- Gallery metadata
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  title TEXT NOT NULL, category TEXT NOT NULL, image_url TEXT NOT NULL, description TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_roadside_created_at ON public.roadside_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_roadside_status ON public.roadside_requests(status);
CREATE INDEX IF NOT EXISTS idx_fleet_created_at ON public.fleet_inquiries(created_at DESC);

-- Phase 1: apply only after the matching frontend and staff accounts are ready.
-- This script is for the existing Singh Truck & Trailer Repair database.
-- Changes are transactional; existing data is not modified.
BEGIN;

DO $$
DECLARE p record;
BEGIN
  FOR p IN SELECT tablename, policyname FROM pg_policies
    WHERE schemaname = 'public' AND tablename IN ('roadside_requests','fleet_inquiries','contact_messages','gallery_images')
  LOOP
    EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, p.tablename);
  END LOOP;
END $$;

ALTER TABLE public.roadside_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fleet_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.roadside_requests, public.fleet_inquiries, public.contact_messages, public.gallery_images FROM PUBLIC, anon, authenticated;

-- Public users can create requests but cannot view rows or set staff-only fields.
GRANT INSERT (id,customer_name,phone_number,company_name,truck_trailer_type,truck_make_model,unit_number,breakdown_location,highway,mile_marker,repair_type,description,photo_url,preferred_contact_method,latitude,longitude)
ON public.roadside_requests TO anon, authenticated;
GRANT INSERT (id,company_name,contact_person,phone_number,email_address,fleet_size,vehicle_types,services_required,additional_requirements)
ON public.fleet_inquiries TO anon, authenticated;
GRANT INSERT (id,name,phone,email,subject,message)
ON public.contact_messages TO anon, authenticated;

CREATE POLICY roadside_public_create ON public.roadside_requests FOR INSERT TO anon, authenticated
WITH CHECK (status = 'New Request' AND admin_notes IS NULL AND char_length(customer_name) BETWEEN 1 AND 200 AND char_length(phone_number) BETWEEN 1 AND 50 AND char_length(description) BETWEEN 1 AND 10000 AND char_length(breakdown_location) BETWEEN 1 AND 2000);
CREATE POLICY fleet_public_create ON public.fleet_inquiries FOR INSERT TO anon, authenticated
WITH CHECK (status = 'New' AND admin_notes IS NULL AND char_length(company_name) BETWEEN 1 AND 200 AND char_length(contact_person) BETWEEN 1 AND 200 AND char_length(phone_number) BETWEEN 1 AND 50 AND char_length(email_address) BETWEEN 1 AND 320);
CREATE POLICY contact_public_create ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (status = 'New' AND char_length(name) BETWEEN 1 AND 200 AND char_length(phone) BETWEEN 1 AND 50 AND char_length(message) BETWEEN 1 AND 10000);

-- Staff role is a trusted app_metadata flag set by project administrator,
-- not editable user_metadata. Ordinary authenticated users are not staff.
GRANT SELECT ON public.roadside_requests, public.fleet_inquiries, public.contact_messages TO authenticated;
GRANT UPDATE (status,admin_notes) ON public.roadside_requests, public.fleet_inquiries TO authenticated;
GRANT UPDATE (status) ON public.contact_messages TO authenticated;

CREATE POLICY roadside_staff_read ON public.roadside_requests FOR SELECT TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');
CREATE POLICY roadside_staff_update ON public.roadside_requests FOR UPDATE TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true')
WITH CHECK ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true' AND status IN ('New Request','Contacted','Service Confirmed','In Progress','Completed','Cancelled'));
CREATE POLICY fleet_staff_read ON public.fleet_inquiries FOR SELECT TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');
CREATE POLICY fleet_staff_update ON public.fleet_inquiries FOR UPDATE TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true')
WITH CHECK ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true' AND status IN ('New','Contacted','In Progress','Closed'));
CREATE POLICY contact_staff_read ON public.contact_messages FOR SELECT TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');
CREATE POLICY contact_staff_update ON public.contact_messages FOR UPDATE TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true')
WITH CHECK ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true' AND status IN ('New','Replied','Archived'));

-- Gallery is public read-only and editable by authorized staff.
GRANT SELECT ON public.gallery_images TO anon, authenticated;
GRANT INSERT (title,category,image_url,description), UPDATE (title,category,image_url,description), DELETE ON public.gallery_images TO authenticated;
CREATE POLICY gallery_public_read ON public.gallery_images FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY gallery_staff_create ON public.gallery_images FOR INSERT TO authenticated
WITH CHECK ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');
CREATE POLICY gallery_staff_update ON public.gallery_images FOR UPDATE TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true')
WITH CHECK ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');
CREATE POLICY gallery_staff_delete ON public.gallery_images FOR DELETE TO authenticated
USING ((select auth.jwt()->'app_metadata'->>'singh_staff') = 'true');

COMMIT;
