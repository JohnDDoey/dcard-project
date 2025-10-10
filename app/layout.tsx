import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DCARD - Connecter la diaspora autrement',
  description: 'DCARD facilite les transferts de valeur entre les diasporas et leurs proches sur le continent. Une solution simple, claire et sans frais cachés.',
  keywords: 'diaspora, transferts, Afrique, fintech, mobile money, DCARD',
  authors: [{ name: 'DCARD Team' }],
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}


