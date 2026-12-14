-- Create gallery images table for backend image management
CREATE TABLE IF NOT EXISTS public.gallery_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL
);

-- Row Level Security
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE public.gallery_images TO anon, authenticated;

CREATE POLICY "Allow public read on gallery_images"
ON public.gallery_images FOR SELECT TO public USING (true);

CREATE POLICY "Allow public insert on gallery_images"
ON public.gallery_images FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Allow public update on gallery_images"
ON public.gallery_images FOR UPDATE TO public USING (true);

CREATE POLICY "Allow public delete on gallery_images"
ON public.gallery_images FOR DELETE TO public USING (true);

-- Seed initial confirmed gallery images
INSERT INTO public.gallery_images (title, category, image_url, description)
VALUES
(
  'Highway Shoulder Heavy-Duty Brake Chamber Service',
  'Brake repairs',
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  'On-site replacement of a locked brake chamber on a commercial semi-trailer along the I-35 corridor.'
),
(
  'Commercial Semi-Truck Drive Axle Tire Replacement',
  'Tire replacement',
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80',
  'Rapid roadside installation of a new commercial grade tire following a severe highway blowout.'
),
(
  'Air Spring & Air Suspension Diagnostic',
  'Air system repairs',
  'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80',
  'Tractor air suspension bag replacement restoring proper ride height and brake air pressure.'
),
(
  'Heavy-Duty Class 8 Truck Jump-Start & Charging Test',
  'Roadside repairs',
  'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=1000&q=80',
  'High-amperage roadside jump start and alternator diagnostics on a stranded freight carrier.'
),
(
  'Mobile Service Vehicle Prepared for Emergency Dispatch',
  'Mobile service vehicles',
  'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1000&q=80',
  'Fully equipped mobile unit loaded with commercial pneumatic tools, air lines, and high-volume air compressors.'
),
(
  'Commercial Trailer Wheel End Inspection',
  'Truck and trailer repairs',
  'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1000&q=80',
  'Roadside brake drum and slack adjuster evaluation to safely release locked trailer wheels.'
),
(
  'Heavy-Duty Diagnostic & Pneumatic Equipment',
  'Tools and equipment',
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
  'Specialized torque multipliers, 1-inch pneumatic impact wrenches, and high-pressure hose repair kits.'
);
