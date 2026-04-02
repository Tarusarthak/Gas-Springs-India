import type { Metadata } from 'next';
import { Rajdhani, Exo_2, Space_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const exo2 = Exo_2({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gas Springs India | Precision Engineering Solutions',
  description:
    'Gas Springs India — a subsidiary of Saavia Impex Private Limited. Industrial-grade gas springs for furniture, automotive, medical, and heavy-duty applications.',
  keywords: ['gas springs', 'lift springs', 'industrial springs', 'India', 'B2B'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${exo2.variable} ${spaceMono.variable}`}>
      <body className="bg-void text-chrome font-body antialiased">
        <div className="fixed inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-100 pointer-events-none z-0" />
        <div className="fixed inset-0 bg-hero-gradient pointer-events-none z-0" />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
