import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CV Sudarah Sontoloyoh',
  description: 'Aplikasi pembuatan CV profesional universal dan ATS-ready dengan auto-save lokal dan ekspor PDF langsung.',
  icons: {
    icon: '/assets/aistudio/sudarah_logo_square.png',
    apple: '/assets/aistudio/sudarah_logo_square.png',
  },
  openGraph: {
    title: 'CV Sudarah Sontoloyoh',
    description: 'Aplikasi pembuatan CV profesional universal dan ATS-ready dengan auto-save lokal dan ekspor PDF langsung.',
    type: 'website',
    images: ['/assets/aistudio/sudarah_logo_square.png'],
  },
  twitter: {
    card: 'summary',
    title: 'CV Sudarah Sontoloyoh',
    description: 'Aplikasi pembuatan CV profesional universal dan ATS-ready dengan auto-save lokal dan ekspor PDF langsung.',
    images: ['/assets/aistudio/sudarah_logo_square.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full" style={{ backgroundColor: '#f8fafc', color: '#0f172a' }}>
      <head>
        <link rel="icon" href="/assets/aistudio/sudarah_logo_square.png" type="image/png" />
      </head>
      <body
        className="min-h-full flex flex-col font-sans"
        style={{ backgroundColor: '#f8fafc', color: '#0f172a' }}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
