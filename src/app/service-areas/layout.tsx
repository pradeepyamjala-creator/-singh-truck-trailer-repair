import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Dallas–Fort Worth Truck Repair Service Areas",
  description: "Explore mobile truck and trailer repair coverage in Dallas, Fort Worth, Denton, Irving and surrounding North Texas corridors.",
  alternates: { canonical: '/service-areas' },
  openGraph: { title: "Dallas–Fort Worth Truck Repair Service Areas | Singh Truck & Trailer Repair", description: "Explore mobile truck and trailer repair coverage in Dallas, Fort Worth, Denton, Irving and surrounding North Texas corridors.", url: '/service-areas', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
