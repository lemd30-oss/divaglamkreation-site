import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  openGraph: {
    type: 'article',
    url: '/blog/your-worth-was-never-a-checklist',
    siteName: 'DivaglamKreation',
    title: 'Your Worth Was Never a Checklist',
    description: "Before you grade this year by what you didn't finish, a faith-rooted December reflection on worth, unseen effort, and one journal question to sit with.",
    images: [{ url: '/images/brand/glow-owl.png', alt: 'The DivaglamKreation Glow Owl' }],
  },
};

export default function YourWorthChecklistLayout({ children }: { children: ReactNode }) {
  return children;
}
