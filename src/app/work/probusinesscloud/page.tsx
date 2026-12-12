import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';

const url = 'https://www.shamrozafalak.com/work/probusinesscloud/';

export const metadata: Metadata = {
  title: 'ProBusinessCloud — POS & Business Management SaaS — Shamroza Falak',
  description:
    'Case study: ProBusinessCloud, a POS and business management platform for sales, inventory, purchasing, customers, suppliers, staff and reporting. Built by Shamroza Falak with React, Node.js, Express, MongoDB and Flutter.',
  alternates: { canonical: url },
  openGraph: {
    type: 'article',
    title: 'ProBusinessCloud — One Platform. Complete Business Control.',
    description: 'A POS and business management SaaS built by Shamroza Falak: web app, REST API and Flutter mobile app.',
    url,
    images: ['/work/probusinesscloud/og.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function Page() {
  return <CaseStudyPage />;
}
