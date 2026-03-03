import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Layout/Navbar';
import Footer from '@/components/Layout/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Hood Welding | Mobile Welding & Custom Fabrication Las Vegas',
  description: 'Expert mobile welding and custom metal fabrication services throughout Las Vegas, NV. We specialize in on-site heavy equipment repairs, CNC plasma cutting, and precision commercial metalwork.',
  colorScheme: 'dark light',
  keywords: 'Mobile Welding Las Vegas, Custom Metal Fabrication, CNC Plasma Cutting Nevada, TIG Welding, MIG Welding, Structural Steel Repair, Fleet Maintenance, Emergency Welder',
  openGraph: {
    title: 'Hood Welding | Mobile Welding & Custom Fabrication Las Vegas',
    description: 'Expert mobile welding and custom metal fabrication services throughout Las Vegas, NV. We bring the shop to you.',
    url: 'https://hoodwelding.com',
    siteName: 'Hood Welding LLC',
    images: [
      {
        url: '/og-image.jpg', // Placeholder for actual graph image
        width: 1200,
        height: 630,
        alt: 'Hood Welding - Las Vegas Mobile Welding Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hood Welding | Las Vegas Mobile Welding',
    description: 'Expert on-site welding and custom fabrication services across the Las Vegas valley.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main style={{ paddingTop: '80px', minHeight: 'calc(100vh - 400px)' }}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
