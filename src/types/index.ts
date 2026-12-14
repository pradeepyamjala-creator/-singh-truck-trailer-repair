export type RoadsideStatus = 
  | 'New Request' 
  | 'Contacted' 
  | 'Service Confirmed' 
  | 'In Progress' 
  | 'Completed' 
  | 'Cancelled';

export interface RoadsideRequest {
  id: string;
  created_at: string;
  customer_name: string;
  phone_number: string;
  company_name?: string;
  truck_trailer_type: string;
  truck_make_model: string;
  unit_number?: string;
  breakdown_location: string;
  highway?: string;
  mile_marker?: string;
  repair_type: string;
  description: string;
  photo_url?: string;
  preferred_contact_method: 'phone' | 'text' | 'either';
  latitude?: number | null;
  longitude?: number | null;
  status: RoadsideStatus;
  admin_notes?: string;
}

export interface FleetInquiry {
  id: string;
  created_at: string;
  company_name: string;
  contact_person: string;
  phone_number: string;
  email_address: string;
  fleet_size: string;
  vehicle_types?: string;
  services_required: string[];
  additional_requirements?: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed';
  admin_notes?: string;
}

export interface ContactMessage {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
  status: 'New' | 'Replied' | 'Archived';
}

export interface ServiceCategory {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  image: string;
  items: string[];
  symptoms: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Roadside repairs' | 'Mobile service vehicles' | 'Truck and trailer repairs' | 'Tire replacement' | 'Brake repairs' | 'Air system repairs' | 'Tools and equipment';
  image: string;
  description: string;
}
