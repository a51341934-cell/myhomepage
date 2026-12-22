/* GADOORY Turnkey Store Engine | License Serial: GDR-WM-A6-F2DD23D5C0D2 | Unauthorized redistribution prohibited */
import type { Metadata } from 'next';
import './globals.css';
import { getStoreConfig } from '@/lib/data-engine';

export async function generateMetadata(): Promise<Metadata> {
  const config = await getStoreConfig();
  return {
    title: `${config.brand.name} | ${config.brand.slogan}`,
    description: config.brand.heroSubtitle,
    other: {
      'gadoory-license': 'GDR-WM-A6-F2DD23D5C0D2',
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
