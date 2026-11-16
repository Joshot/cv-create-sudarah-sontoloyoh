import type { Metadata } from 'next';
import './globals.css';
import { I18nProvider } from '@/lib/i18n';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'CV Sudarah Sontoloyoh',
  description: 'Professional ATS-ready curriculum vitae builder with instant vector PDF export and AI enhancement.',
  icons: {
    icon: '/assets/aistudio/sudarah_logo_square.png',
    apple: '/assets/aistudio/sudarah_logo_square.png',
  },
  openGraph: {
    title: 'CV Sudarah Sontoloyoh',
    description: 'Professional ATS-ready curriculum vitae builder with instant vector PDF export and AI enhancement.',
    type: 'website',
    images: ['/assets/aistudio/sudarah_logo_square.png'],
  },
  twitter: {
    card: 'summary',
    title: 'CV Sudarah Sontoloyoh',
    description: 'Professional ATS-ready curriculum vitae builder with instant vector PDF export and AI enhancement.',
    images: ['/assets/aistudio/sudarah_logo_square.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full" style={{ backgroundColor: '#f8fafc', color: '#0f172a' }}>
      <head>
        <link rel="icon" href="/assets/aistudio/sudarah_logo_square.png" type="image/png" />
      </head>
      <body
        className="min-h-full flex flex-col font-sans"
        style={{ backgroundColor: '#f8fafc', color: '#0f172a' }}
        suppressHydrationWarning
      >
        <I18nProvider>
          {children}
          <Analytics />
        </I18nProvider>
      </body>
    </html>
  );
}
