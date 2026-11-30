import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import '../styles/platform.css';
const display = localFont({ src: '../../public/fonts/barlow-800.woff2', variable: '--font-display', display: 'swap', weight: '800' });
const body = localFont({ src: [{ path: '../../public/fonts/inter-400.woff2', weight: '400' },{ path: '../../public/fonts/inter-700.woff2', weight: '700' }], variable: '--font-body', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://apb-league-iignite.farhaan786in.chatgpt.site'),
  title: "APB | The Interior Industry's Pickleball League | iignite",
  description: 'Discover APB, a competitive pickleball league bringing together the interior design and architecture industry. Explore teams, fixtures, standings and tournament updates.',
  robots: { index: false, follow: false },
  openGraph: { title: 'APB — Where Design Meets the Game', description: 'The interior industry’s pickleball league. A demonstration by iignite.', type: 'website', images: [{url:'/images/social-share.jpg',width:1200,height:630,alt:'APB — Where Design Meets the Game'}] },
  twitter: { card: 'summary_large_image', title: 'APB — Where Design Meets the Game', images: ['/images/social-share.jpg'] },
  icons: { icon: '/favicon.svg' },
};
export default function RootLayout({ children }: Readonly<{children:React.ReactNode}>) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
