import { CommandPalette } from '@/components/CommandPalette';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SITE_CONFIG } from '@/data/portfolio';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.designation}`,
  description: SITE_CONFIG.tagline,
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.designation}`,
    description: SITE_CONFIG.tagline,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <div aria-hidden="true" className="grain-overlay" />
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none fixed inset-0 z-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          />
          <Navbar />
          <CommandPalette />
          <main id="top" className="relative z-10 min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
