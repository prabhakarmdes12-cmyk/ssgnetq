import './globals.css';

export const metadata = {
  title: 'SSG NetQ | Enterprise Cloud & Cybersecurity Intelligence Platform',
  description:
    'Enterprise cloud, cybersecurity, IT infrastructure, and managed operations designed to keep businesses resilient, secure, and always operational.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
