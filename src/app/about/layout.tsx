import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Singh Truck & Trailer Repair",
  description: "Learn about our mobile heavy-duty commercial truck and trailer repair service within 30 miles of Parker, TX.",
  alternates: { canonical: '/about' },
  openGraph: { title: "About Singh Truck & Trailer Repair | Singh Truck & Trailer Repair", description: "Learn about our mobile heavy-duty commercial truck and trailer repair service within 30 miles of Parker, TX.", url: '/about', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
