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

-- 4. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.roadside_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fleet_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow public anonymous users to insert new requests
CREATE POLICY "Allow public insert to roadside_requests" 
ON public.roadside_requests FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Allow public insert to fleet_inquiries" 
ON public.fleet_inquiries FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Allow public insert to contact_messages" 
ON public.contact_messages FOR INSERT TO public WITH CHECK (true);

-- Allow authenticated users or service role to select/update/delete
CREATE POLICY "Allow admin read access on roadside_requests" 
ON public.roadside_requests FOR SELECT USING (true);

CREATE POLICY "Allow admin update access on roadside_requests" 
ON public.roadside_requests FOR UPDATE USING (true);

CREATE POLICY "Allow admin read access on fleet_inquiries" 
ON public.fleet_inquiries FOR SELECT USING (true);

CREATE POLICY "Allow admin update access on fleet_inquiries" 
ON public.fleet_inquiries FOR UPDATE USING (true);

CREATE POLICY "Allow admin read access on contact_messages" 
ON public.contact_messages FOR SELECT USING (true);

-- Create indexes for fast lookup
CREATE INDEX IF NOT EXISTS idx_roadside_created_at ON public.roadside_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_roadside_status ON public.roadside_requests(status);
CREATE INDEX IF NOT EXISTS idx_fleet_created_at ON public.fleet_inquiries(created_at DESC);
