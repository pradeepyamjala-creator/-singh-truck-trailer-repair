import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Commercial Fleet Roadside Repair in DFW",
  description: "Mobile roadside support for commercial fleets and owner-operators throughout Dallas–Fort Worth and North Texas.",
  alternates: { canonical: '/fleet-services' },
  openGraph: { title: "Commercial Fleet Roadside Repair in DFW | Singh Truck & Trailer Repair", description: "Mobile roadside support for commercial fleets and owner-operators throughout Dallas–Fort Worth and North Texas.", url: '/fleet-services', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
