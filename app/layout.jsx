import { IBM_Plex_Mono, IBM_Plex_Sans, Manrope } from 'next/font/google';
import Script from 'next/script';

import './globals.css';

const bodyFont = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const displayFont = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex-sans',
  weight: ['500', '600', '700'],
  display: 'swap',
});

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata = {
  title: 'SSG NetQ | Enterprise Cloud, Cybersecurity and Managed Operations',
  description:
    'Premium enterprise cloud, cybersecurity, infrastructure, and managed operations designed to give business-critical teams more visibility, resilience, and control.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}
    >
      <body>
        <Script id="enable-js" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
