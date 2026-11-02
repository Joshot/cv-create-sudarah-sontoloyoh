import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dynamic CV & Resume Builder',
  description: 'Create, customize, and export professional ATS-ready resumes and CVs with real-time preview and intelligent section management.',
  openGraph: {
    title: 'Dynamic CV & Resume Builder',
    description: 'Create, customize, and export professional ATS-ready resumes and CVs with real-time preview and intelligent section management.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dynamic CV & Resume Builder',
    description: 'Create, customize, and export professional ATS-ready resumes and CVs with real-time preview and intelligent section management.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50 text-slate-900 antialiased">
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
