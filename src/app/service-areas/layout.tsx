import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "30-Mile Mobile Truck Repair Service Area | Parker, TX",
  description: "Mobile truck and trailer repair within a 30-mile radius of Parker, Texas 75002.",
  alternates: { canonical: '/service-areas' },
  openGraph: { title: "30-Mile Mobile Truck Repair Service Area | Parker, TX | Singh Truck & Trailer Repair", description: "Mobile truck and trailer repair within a 30-mile radius of Parker, Texas 75002.", url: '/service-areas', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
