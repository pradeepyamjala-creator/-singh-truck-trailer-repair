import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Commercial Fleet Roadside Repair near Parker, TX",
  description: "Mobile roadside support for commercial fleets and owner-operators within 30 miles of Parker, Texas.",
  alternates: { canonical: '/fleet-services' },
  openGraph: { title: "Commercial Fleet Roadside Repair near Parker, TX | Singh Truck & Trailer Repair", description: "Mobile roadside support for commercial fleets and owner-operators within 30 miles of Parker, Texas.", url: '/fleet-services', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
