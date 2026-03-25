import Script from 'next/script';

import './globals.css';

export const metadata = {
  title: 'SSG NetQ | Enterprise Cloud, Cybersecurity and Managed Operations',
  description:
    'Premium enterprise cloud, cybersecurity, infrastructure, and managed operations designed to give business-critical teams more visibility, resilience, and control.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script id="enable-js" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
