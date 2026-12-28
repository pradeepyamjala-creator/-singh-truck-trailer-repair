import { createClient } from '@supabase/supabase-js';
import type { RoadsideRequest, FleetInquiry, ContactMessage, GalleryItem } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
export const isSupabaseConfigured = Boolean(supabaseUrl.startsWith('https://') && !supabaseUrl.includes('your-supabase-project') && supabaseAnonKey);
export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;

const failure = 'We could not save your request. Please call dispatch at 469-929-4007.';
function client() {
  if (!supabase) throw new Error('Database is not configured.');
  return supabase;
}
// Save to Supabase first; submit a dispatch email notification copy via Netlify Forms.
async function notifyDispatch(table: string, id: string, fields: Record<string, unknown>): Promise<boolean> {
  const types: Record<string, string> = {
    roadside_requests: 'Roadside service request',
    fleet_inquiries: 'Fleet service inquiry',
    contact_messages: 'Contact inquiry or request change',
  };
  const name = String(fields.customer_name || fields.contact_person || fields.name || '');
  const phone = String(fields.phone_number || fields.phone || '');
  const email = String(fields.email_address || fields.email || '');
  const details = Object.entries(fields)
    .filter(([key, value]) => !['customer_name', 'contact_person', 'name', 'phone_number', 'phone', 'email_address', 'email'].includes(key) && value !== null && value !== '')
    .map(([key, value]) => key.replaceAll('_', ' ') + ': ' + (Array.isArray(value) ? value.join(', ') : String(value)))
    .join('\n');
  const body = new URLSearchParams({ 'form-name': 'dispatch-inquiries', 'bot-field': '', request_type: types[table] || 'Service inquiry', reference_id: id, name, phone, email, details });
  try {
    const response = await fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(10000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
type SubmitResult = { success: true; id: string; notificationAccepted: boolean; error?: never } | { success: false; error: string; id?: never; notificationAccepted?: never };
async function submit(table: string, fields: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const id = crypto.randomUUID();
    const { error } = await client().from(table).insert({ ...fields, id });
    if (error) throw error;
    const notificationAccepted = await notifyDispatch(table, id, fields);
    return { success: true, id, notificationAccepted };
  } catch {
    return { success: false, error: failure };
  }
}
export function submitRoadsideRequest(data: Omit<RoadsideRequest, 'id' | 'created_at' | 'status'>) {
  const { customer_name, phone_number, company_name, truck_trailer_type, truck_make_model, unit_number, breakdown_location, highway, mile_marker, repair_type, description, photo_url, preferred_contact_method, latitude, longitude } = data;
  return submit('roadside_requests', { customer_name, phone_number, company_name, truck_trailer_type, truck_make_model, unit_number, breakdown_location, highway, mile_marker, repair_type, description, photo_url, preferred_contact_method, latitude, longitude });
}
export function submitFleetInquiry(data: Omit<FleetInquiry, 'id' | 'created_at' | 'status'>) {
  const { company_name, contact_person, phone_number, email_address, fleet_size, vehicle_types, services_required, additional_requirements } = data;
  return submit('fleet_inquiries', { company_name, contact_person, phone_number, email_address, fleet_size, vehicle_types, services_required, additional_requirements });
}
export function submitContactMessage(data: Omit<ContactMessage, 'id' | 'created_at' | 'status'>) {
  const { name, phone, email, subject, message } = data;
  return submit('contact_messages', { name, phone, email, subject, message });
}

async function fetchRecords<T>(table: string): Promise<T[]> {
  const { data, error } = await client().from(table).select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as T[];
}
export const fetchRoadsideRequests = () => fetchRecords<RoadsideRequest>('roadside_requests');
export const fetchFleetInquiries = () => fetchRecords<FleetInquiry>('fleet_inquiries');
export const fetchContactMessages = () => fetchRecords<ContactMessage>('contact_messages');

async function update(table: string, id: string, updates: Record<string, unknown>): Promise<boolean> {
  try {
    const { data, error } = await client().from(table).update(updates).eq('id', id).select('id').single();
    return !error && data?.id === id;
  } catch { return false; }
}
export function updateRoadsideRequest(id: string, updates: Partial<Pick<RoadsideRequest, 'status' | 'admin_notes'>>) {
  return update('roadside_requests', id, updates);
}
export function updateFleetInquiry(id: string, updates: Partial<Pick<FleetInquiry, 'status' | 'admin_notes'>>) {
  return update('fleet_inquiries', id, updates);
}
export function updateContactMessage(id: string, status: ContactMessage['status']) {
  return update('contact_messages', id, { status });
}

export async function fetchGalleryImages(staff = false): Promise<GalleryItem[]> {
  try {
    const data = await fetchRecords<{id: string; title: string; category: GalleryItem['category']; image_url: string; description: string}>('gallery_images');
    return data.map(item => ({ id: item.id, title: item.title, category: item.category, image: item.image_url, description: item.description }));
  } catch (error) {
    if (staff) throw error;
    return [];
  }
}
export async function createGalleryImage(item: Omit<GalleryItem, 'id'>) {
  try {
    const { data, error } = await client().from('gallery_images').insert({ title: item.title, category: item.category, image_url: item.image, description: item.description }).select('id').single();
    if (error || !data) throw new Error('Unable to save photo.');
    return { success: true, id: data.id as string };
  } catch { return { success: false, error: 'Unable to save photo.' }; }
}
export function updateGalleryImage(id: string, updates: Partial<Omit<GalleryItem, 'id'>>) {
  const { title, category, image, description } = updates;
  return update('gallery_images', id, { title, category, image_url: image, description });
}
export async function deleteGalleryImage(id: string) {
  try {
    const { data, error } = await client().from('gallery_images').delete().eq('id', id).select('id').single();
    return !error && data?.id === id;
  } catch { return false; }
}
