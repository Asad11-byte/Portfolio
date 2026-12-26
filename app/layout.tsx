import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.role} | RAG, Agents & LLM Applications`,
  description: `${siteConfig.tagline} Based in Mandi Bahauddin, Pakistan.`,
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: `${siteConfig.tagline} Based in Mandi Bahauddin, Pakistan.`,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var theme = localStorage.getItem('portfolio-theme');
                document.documentElement.classList.toggle('dark', theme !== 'light');
              })();
            `,
          }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
