import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist-mono', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.shamrozafalak.com'),
  title: 'Shamroza Falak — MERN & GoHighLevel Developer',
  description: 'Shamroza Falak builds MERN stack apps, GoHighLevel marketplace apps, SaaS products, integrations and automations.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    title: 'Shamroza Falak — MERN & GoHighLevel Developer',
    description: 'Production web apps, GoHighLevel marketplace apps, SaaS products, integrations and automations.',
    url: 'https://www.shamrozafalak.com/',
  },
};

export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark light', width: 'device-width', initialScale: 1 };

// Apply the saved theme before first paint so there's no flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/images/portrait-studio.webp" type="image/webp" />
      </head>
      <body>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
