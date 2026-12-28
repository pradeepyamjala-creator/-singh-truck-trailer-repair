import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Mobile Heavy-Duty Truck & Trailer Repair Services",
  description: "Commercial tires, brakes, air suspension, air leaks, jump-starts and mobile repair in the Dallas–Fort Worth area.",
  alternates: { canonical: '/services' },
  openGraph: { title: "Mobile Heavy-Duty Truck & Trailer Repair Services | Singh Truck & Trailer Repair", description: "Commercial tires, brakes, air suspension, air leaks, jump-starts and mobile repair in the Dallas–Fort Worth area.", url: '/services', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
