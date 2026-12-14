# Singh Truck & Trailer Repair — Commercial Website & Dispatch System

> **Primary Slogan:** Keeping Your Truck on the Road  
> **Secondary Slogan:** Heavy-Duty Repairs. Wherever You Need Us.  
> **Phone Hotline:** 469-929-4007  
> **Domain:** singhtrucksrepair.com  
> **Model:** 100% Mobile Commercial Roadside Assistance (DFW & North Texas)

---

## 1. Project Overview

Singh Truck & Trailer Repair specializes exclusively in heavy-duty commercial truck and trailer roadside breakdown recovery. This platform is engineered for commercial trucking fleets, owner-operators, and logistics dispatchers.

### Core Architecture & Tech Stack
- **Framework:** Next.js (App Router, Static SSR/SSG Prerendering)
- **Language:** TypeScript 5.7
- **Styling:** Tailwind CSS 3.4 (Industrial dark aesthetic, emergency red `#D90429`, safety amber `#FFB000`, metallic silver `#C0C7D1`)
- **Icons:** Lucide React
- **Database & Backend:** Supabase PostgreSQL with Row Level Security (RLS) + instant browser fallback storage
- **SEO & Structured Data:** `AutomotiveBusiness` / `LocalBusiness` JSON-LD schema with North Texas `GeoCircle` coverage, XML sitemap (`/sitemap.xml`), and `robots.txt`

---

## 2. Implemented Pages & Features

1. **Home (`/`)**:
   - Hero with dark industrial overlay and emergency dispatch hotline (`469-929-4007`).
   - Trust indicators for Class 7/8 commercial rigs.
   - Confirmed services overview cards with symptom lists.
   - Why Choose Us (Mobile service, minimizing downtime, driver & fleet support).
   - 4-step process: Call &rarr; Share Location &rarr; Confirm Scope &rarr; Mobile Repair.
   - High-contrast emergency call-to-action section.
   - North Texas freight corridor coverage ticker (I-35, I-20, I-30, I-45, etc.).

2. **Our Services (`/services`)**:
   - Dedicated coverage of confirmed services:
     - Commercial Tire Services (New & used tires, roadside tire replacement)
     - Brake System Repairs (Brake drums, chambers, air brake systems)
     - Air Suspension & Air System Repairs (Airbags, air springs, air leaks, air dryers)
     - Electrical System & Jump-Starts (Heavy-duty alternator/battery, high-amp jump-starts)
     - Mobile Roadside Assistance (Emergency semi-truck & trailer recovery)
   - Scope disclaimer explicitly noting non-advertised services (no towing, engine rebuilds, or oil changes).

3. **Roadside Assistance Request (`/roadside-assistance`)**:
   - Emergency 911 traffic hazard warning banner.
   - GPS-assisted "Use My Current Location" button with browser permission handling and lat/long coordinate capture.
   - Complete breakdown form (driver name, mobile, rig make/model, unit #, highway, mile marker, repair category, symptoms, photo upload).
   - Instant persistence to Supabase (or localStorage fallback).
   - Responsible confirmation messaging clarifying that dispatch occurs upon phone confirmation.

4. **Service Areas (`/service-areas`)**:
   - 20 confirmed DFW & North Texas cities: Dallas, Fort Worth, Denton, Irving, Arlington, Grand Prairie, Lewisville, Carrollton, Farmers Branch, Grapevine, Coppell, Frisco, Plano, McKinney, Richardson, Garland, Mesquite, Hutchins, Wilmer, Lancaster.
   - 10 confirmed highway corridors: I-35, I-35E, I-35W, I-20, I-30, I-45, I-635, I-820, US-75, US-380.
   - Prompt encouraging drivers outside primary areas to call dispatch.

5. **Fleet Services (`/fleet-services`)**:
   - Dedicated landing page for trucking companies, commercial carriers, and trailer fleet managers.
   - Fleet inquiry form with fleet size, vehicle types, service requirements, and route notes.

6. **About Us (`/about`)**:
   - Business introduction verbatim per prompt requirements.
   - Company values, mobile unit capabilities, and official Singh badge branding.

7. **Gallery (`/gallery`)**:
   - Filterable categories: Roadside repairs, Mobile service vehicles, Truck & trailer repairs, Tire replacement, Brake repairs, Air system repairs, Tools and equipment.
   - Interactive lightbox preview modal with direct call and request buttons.

8. **FAQs (`/faqs`)**:
   - Interactive expandable accordion for all 13 questions with transparent, non-fabricated answers directing pricing inquiries to dispatch.

9. **Contact Us (`/contact`)**:
   - Direct click-to-call (`tel:+14699294007`) and SMS (`sms:+14699294007`) triggers.
   - General inquiry contact form.

10. **Business Management Dashboard (`/admin`)**:
    - Protected by PIN authentication (Default PIN: `4699`, configurable via `NEXT_PUBLIC_ADMIN_PIN`).
    - Real-time Roadside Requests manager with status pipeline (`New Request`, `Contacted`, `Service Confirmed`, `In Progress`, `Completed`, `Cancelled`).
    - Driver direct call links and one-click Google Maps GPS coordinate navigation.
    - Technician dispatch notes editor.
    - Fleet inquiry viewer.
    - Live Supabase connection diagnostic indicator.

11. **Legal & Compliance**:
    - Privacy Policy (`/privacy-policy`)
    - Terms & Conditions (`/terms-and-conditions`)
    - Service Disclaimer (`/service-disclaimer`)

12. **Mobile Sticky Action Bar**:
    - Persistent sticky bottom bar on mobile screens with 1-tap "Call Now", "Text Us", and "Request Service".

---

## 3. Connecting to Supabase

1. Open your [Supabase Dashboard](https://supabase.com).
2. Create a new project or select an existing one.
3. In the **SQL Editor**, open `supabase-schema.sql` from this repository and run it. This will create:
   - `public.roadside_requests`
   - `public.fleet_inquiries`
   - `public.contact_messages`
   - Row Level Security (RLS) policies allowing public submissions and admin reads/updates.
4. In your project settings, copy your **Project URL** and **Anon Public Key**.
5. Update your `.env.local` file:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsIn...
   NEXT_PUBLIC_ADMIN_PIN=4699
   ```
6. Rebuild or restart the app. The admin dashboard at `/admin` will automatically indicate **Supabase Connected (Live DB)**.

---

## 4. Connecting Your GoDaddy Domain (`singhtrucksrepair.com`)

### For Netlify Deployment:
1. Log in to [Netlify](https://app.netlify.com).
2. Create a new site from your GitHub repository (or run `netlify deploy`).
3. Under **Site Configuration &rarr; Domain Management**, add custom domain: `singhtrucksrepair.com`.
4. Log in to your [GoDaddy Domain Portfolio](https://dcc.godaddy.com):
   - Go to **DNS Management** for `singhtrucksrepair.com`.
   - Add/edit **A Record**:
     - **Host:** `@`
     - **Points to:** `75.2.60.5`
     - **TTL:** 1 Hour (or 600 seconds)
   - Add/edit **CNAME Record**:
     - **Host:** `www`
     - **Points to:** `<your-site-name>.netlify.app`
     - **TTL:** 1 Hour
5. Netlify will automatically provision a free Let's Encrypt SSL certificate once DNS resolves.

---

## 5. Google Business Profile & Analytics Integration

1. **Google Business Profile (GBP):**
   - Business Name: `Singh Truck & Trailer Repair`
   - Category: `Truck Repair Shop` / `Commercial Vehicle Repair Service`
   - Service Area: Dallas–Fort Worth and North Texas
   - Phone: `469-929-4007`
   - Hours: 24/7 Roadside Assistance
   - Website URL: `https://singhtrucksrepair.com`
2. **Google Analytics 4 & GTM:**
   - Add your GA4 Measurement ID (`G-XXXXXXXXXX`) into `src/app/layout.tsx` when ready.
   - All telephone links (`tel:+14699294007`) and roadside request forms are tagged for conversion tracking.

---

## 6. Local Development

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```
