import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Truck & Trailer Repair Gallery",
  description: "View the service and equipment gallery for Singh Truck & Trailer Repair.",
  alternates: { canonical: '/gallery' },
  openGraph: { title: "Truck & Trailer Repair Gallery | Singh Truck & Trailer Repair", description: "View the service and equipment gallery for Singh Truck & Trailer Repair.", url: '/gallery', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
