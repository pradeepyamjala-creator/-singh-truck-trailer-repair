import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Truck Roadside Assistance Frequently Asked Questions",
  description: "Answers about mobile commercial truck and trailer repair, service coverage, dispatch and roadside assistance.",
  alternates: { canonical: '/faqs' },
  openGraph: { title: "Truck Roadside Assistance Frequently Asked Questions | Singh Truck & Trailer Repair", description: "Answers about mobile commercial truck and trailer repair, service coverage, dispatch and roadside assistance.", url: '/faqs', siteName: 'Singh Truck & Trailer Repair', type: 'website', images: ['/logo-badge.png'] },
};
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
