import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Emergency Truck Roadside Assistance in DFW",
  description: "Request mobile heavy-duty truck and trailer repair in North Texas. Call 469-929-4007 to confirm technician availability.",
  alternates: { canonical: '/roadside-assistance' },
  openGraph: { title: "Emergency Truck Roadside Assistance in DFW | Singh Truck & Trailer Repair", description: "Request mobile heavy-duty truck and trailer repair in North Texas. Call 469-929-4007 to confirm technician availability.", url: '/roadside-assistance', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
