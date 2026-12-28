import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Mobile Truck Repair Dispatch",
  description: "Call Singh Truck & Trailer Repair at 469-929-4007 or send a non-urgent inquiry online.",
  alternates: { canonical: '/contact' },
  openGraph: { title: "Contact Mobile Truck Repair Dispatch | Singh Truck & Trailer Repair", description: "Call Singh Truck & Trailer Repair at 469-929-4007 or send a non-urgent inquiry online.", url: '/contact', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
