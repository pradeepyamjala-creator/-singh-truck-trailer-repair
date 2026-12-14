import { createClient } from '@supabase/supabase-js';
import type { RoadsideRequest, FleetInquiry, ContactMessage, GalleryItem } from '@/types';
import { GALLERY_ITEMS } from '@/lib/constants';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-supabase-project') &&
  supabaseUrl.startsWith('https://')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local storage fallback keys
const STORAGE_ROADSIDE_KEY = 'singh_roadside_requests_v1';
const STORAGE_FLEET_KEY = 'singh_fleet_inquiries_v1';
const STORAGE_CONTACT_KEY = 'singh_contact_messages_v1';
const STORAGE_GALLERY_KEY = 'singh_gallery_images_v1';

// Seed demo data for testing dashboard if local storage is empty
const INITIAL_ROADSIDE_MOCKS: RoadsideRequest[] = [
  {
    id: 'demo-req-1',
    created_at: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    customer_name: 'Marcus Vance',
    phone_number: '469-555-0142',
    company_name: 'Lone Star Logistics',
    truck_trailer_type: 'Semi-Truck & 53ft Dry Van',
    truck_make_model: '2021 Freightliner Cascadia',
    unit_number: 'Unit #408',
    breakdown_location: 'Shoulder of I-35E Southbound near Exit 410',
    highway: 'Interstate 35E',
    mile_marker: 'MM 410',
    repair_type: 'Brake issue',
    description: 'Brake chamber leaking air pressure rapidly. Low air pressure buzzer sounding on dash.',
    preferred_contact_method: 'phone',
    latitude: 32.7767,
    longitude: -96.7970,
    status: 'In Progress',
    admin_notes: 'Technician dispatched to I-35E shoulder. ETA 20 mins.'
  },
  {
    id: 'demo-req-2',
    created_at: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    customer_name: 'Gurpreet Singh',
    phone_number: '214-555-0188',
    company_name: 'Singh Transport LLC',
    truck_trailer_type: 'Tractor Only (Bobtail)',
    truck_make_model: '2019 Kenworth T680',
    unit_number: 'Unit 12',
    breakdown_location: 'Truck Stop, Hutchins TX',
    highway: 'Interstate 45',
    mile_marker: 'Exit 272',
    repair_type: 'Flat or damaged tire',
    description: 'Drive axle outer dual tire blown out. Need heavy-duty roadside tire replacement.',
    preferred_contact_method: 'phone',
    latitude: 32.6415,
    longitude: -96.7094,
    status: 'Service Confirmed',
    admin_notes: 'Replacement commercial tire confirmed in service truck.'
  }
];

const INITIAL_FLEET_MOCKS: FleetInquiry[] = [
  {
    id: 'demo-fleet-1',
    created_at: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
    company_name: 'Metro Freight Haulers',
    contact_person: 'David Chen, Dispatch Manager',
    phone_number: '972-555-0199',
    email_address: 'dispatch@metrofreightdfw.example',
    fleet_size: '25-50 Units',
    vehicle_types: 'Class 8 Day Cabs & 53ft Reefers',
    services_required: ['Roadside tire replacement', 'Brake system repairs', 'Air system repairs', 'Heavy-duty truck jump-start services'],
    additional_requirements: 'Looking for primary roadside mobile partner for I-20 and I-35 corridors in DFW.',
    status: 'New'
  }
];

function getLocal<T>(key: string, defaultData: T[] = []): T[] {
  if (typeof window === 'undefined') return defaultData;
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
    return JSON.parse(item);
  } catch {
    return defaultData;
  }
}

function setLocal<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Local storage save error', err);
  }
}

// 1. Submit roadside request
export async function submitRoadsideRequest(
  data: Omit<RoadsideRequest, 'id' | 'created_at' | 'status'>
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data: inserted, error } = await supabase
        .from('roadside_requests')
        .insert([{ ...data, status: 'New Request' }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, id: inserted.id };
    }

    const id = 'req_' + Math.random().toString(36).substring(2, 9);
    const newRecord: RoadsideRequest = {
      ...data,
      id,
      created_at: new Date().toISOString(),
      status: 'New Request',
    };
    const current = getLocal<RoadsideRequest>(STORAGE_ROADSIDE_KEY, INITIAL_ROADSIDE_MOCKS);
    setLocal(STORAGE_ROADSIDE_KEY, [newRecord, ...current]);
    return { success: true, id };
  } catch (err: unknown) {
    console.error('Roadside request submission error:', err);
    return { success: false, error: (err as Error)?.message || 'Failed to submit roadside request' };
  }
}

// 2. Submit fleet inquiry
export async function submitFleetInquiry(
  data: Omit<FleetInquiry, 'id' | 'created_at' | 'status'>
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data: inserted, error } = await supabase
        .from('fleet_inquiries')
        .insert([{ ...data, status: 'New' }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, id: inserted.id };
    }

    const id = 'fleet_' + Math.random().toString(36).substring(2, 9);
    const newRecord: FleetInquiry = {
      ...data,
      id,
      created_at: new Date().toISOString(),
      status: 'New',
    };
    const current = getLocal<FleetInquiry>(STORAGE_FLEET_KEY, INITIAL_FLEET_MOCKS);
    setLocal(STORAGE_FLEET_KEY, [newRecord, ...current]);
    return { success: true, id };
  } catch (err: unknown) {
    console.error('Fleet inquiry submission error:', err);
    return { success: false, error: (err as Error)?.message || 'Failed to submit fleet inquiry' };
  }
}

// 3. Submit contact message
export async function submitContactMessage(
  data: Omit<ContactMessage, 'id' | 'created_at' | 'status'>
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data: inserted, error } = await supabase
        .from('contact_messages')
        .insert([{ ...data, status: 'New' }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, id: inserted.id };
    }

    const id = 'msg_' + Math.random().toString(36).substring(2, 9);
    const newRecord: ContactMessage = {
      ...data,
      id,
      created_at: new Date().toISOString(),
      status: 'New',
    };
    const current = getLocal<ContactMessage>(STORAGE_CONTACT_KEY, []);
    setLocal(STORAGE_CONTACT_KEY, [newRecord, ...current]);
    return { success: true, id };
  } catch (err: unknown) {
    console.error('Contact submission error:', err);
    return { success: false, error: (err as Error)?.message || 'Failed to submit contact message' };
  }
}

// 4. Fetch all roadside requests (Admin)
export async function fetchRoadsideRequests(): Promise<RoadsideRequest[]> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('roadside_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data as RoadsideRequest[]) || [];
    }

    return getLocal<RoadsideRequest>(STORAGE_ROADSIDE_KEY, INITIAL_ROADSIDE_MOCKS);
  } catch (err) {
    console.error('Error fetching roadside requests:', err);
    return getLocal<RoadsideRequest>(STORAGE_ROADSIDE_KEY, INITIAL_ROADSIDE_MOCKS);
  }
}

// 5. Update roadside request status / notes (Admin)
export async function updateRoadsideRequest(
  id: string,
  updates: Partial<Pick<RoadsideRequest, 'status' | 'admin_notes'>>
): Promise<boolean> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('roadside_requests')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      return true;
    }

    const current = getLocal<RoadsideRequest>(STORAGE_ROADSIDE_KEY, INITIAL_ROADSIDE_MOCKS);
    const updated = current.map(item => item.id === id ? { ...item, ...updates } : item);
    setLocal(STORAGE_ROADSIDE_KEY, updated);
    return true;
  } catch (err) {
    console.error('Error updating roadside request:', err);
    return false;
  }
}

// 6. Fetch fleet inquiries (Admin)
export async function fetchFleetInquiries(): Promise<FleetInquiry[]> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('fleet_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data as FleetInquiry[]) || [];
    }

    return getLocal<FleetInquiry>(STORAGE_FLEET_KEY, INITIAL_FLEET_MOCKS);
  } catch (err) {
    console.error('Error fetching fleet inquiries:', err);
    return getLocal<FleetInquiry>(STORAGE_FLEET_KEY, INITIAL_FLEET_MOCKS);
  }
}

// 7. Update fleet inquiry status (Admin)
export async function updateFleetInquiry(
  id: string,
  updates: Partial<Pick<FleetInquiry, 'status' | 'admin_notes'>>
): Promise<boolean> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('fleet_inquiries')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      return true;
    }

    const current = getLocal<FleetInquiry>(STORAGE_FLEET_KEY, INITIAL_FLEET_MOCKS);
    const updated = current.map(item => item.id === id ? { ...item, ...updates } : item);
    setLocal(STORAGE_FLEET_KEY, updated);
    return true;
  } catch (err) {
    console.error('Error updating fleet inquiry:', err);
    return false;
  }
}

// 8. Fetch Gallery Images (Live from Supabase or Fallback)
export async function fetchGalleryImages(): Promise<GalleryItem[]> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id,
          title: item.title,
          category: item.category as any,
          image: item.image_url,
          description: item.description,
        }));
      }
    }

    return getLocal<GalleryItem>(STORAGE_GALLERY_KEY, GALLERY_ITEMS);
  } catch (err) {
    console.error('Error fetching gallery images:', err);
    return getLocal<GalleryItem>(STORAGE_GALLERY_KEY, GALLERY_ITEMS);
  }
}

// 9. Add New Gallery Image (Admin)
export async function createGalleryImage(
  item: Omit<GalleryItem, 'id'>
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('gallery_images')
        .insert([{
          title: item.title,
          category: item.category,
          image_url: item.image,
          description: item.description,
        }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, id: data.id };
    }

    const id = 'img_' + Math.random().toString(36).substring(2, 9);
    const newImage: GalleryItem = { ...item, id };
    const current = getLocal<GalleryItem>(STORAGE_GALLERY_KEY, GALLERY_ITEMS);
    setLocal(STORAGE_GALLERY_KEY, [newImage, ...current]);
    return { success: true, id };
  } catch (err: unknown) {
    return { success: false, error: (err as Error)?.message || 'Failed to add image' };
  }
}

// 10. Update Gallery Image (Admin)
export async function updateGalleryImage(
  id: string,
  updates: Partial<Omit<GalleryItem, 'id'>>
): Promise<boolean> {
  try {
    if (isSupabaseConfigured && supabase) {
      const payload: any = {};
      if (updates.title) payload.title = updates.title;
      if (updates.category) payload.category = updates.category;
      if (updates.image) payload.image_url = updates.image;
      if (updates.description) payload.description = updates.description;

      const { error } = await supabase
        .from('gallery_images')
        .update(payload)
        .eq('id', id);

      if (error) throw error;
      return true;
    }

    const current = getLocal<GalleryItem>(STORAGE_GALLERY_KEY, GALLERY_ITEMS);
    const updated = current.map(img => img.id === id ? { ...img, ...updates } : img);
    setLocal(STORAGE_GALLERY_KEY, updated);
    return true;
  } catch (err) {
    console.error('Error updating gallery image:', err);
    return false;
  }
}

// 11. Delete Gallery Image (Admin)
export async function deleteGalleryImage(id: string): Promise<boolean> {
  try {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('gallery_images')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    }

    const current = getLocal<GalleryItem>(STORAGE_GALLERY_KEY, GALLERY_ITEMS);
    setLocal(STORAGE_GALLERY_KEY, current.filter(img => img.id !== id));
    return true;
  } catch (err) {
    console.error('Error deleting gallery image:', err);
    return false;
  }
}
