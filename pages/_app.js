import '@/styles/globals.css';
import localFont from 'next/font/local';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import Opening from '@/components/Opening';
import { useReveal } from '@/lib/hooks';

const display = localFont({ src: '../fonts/bricolage.woff2', variable: '--f-d', weight: '200 800', display: 'swap' });
const body = localFont({ src: '../fonts/figtree.woff2', variable: '--f-b', weight: '300 900', display: 'swap' });
const mono = localFont({
  src: [
    { path: '../fonts/dmmono-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/dmmono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--f-m',
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  useReveal();
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable} app`}>
      <Opening />
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Component {...pageProps} />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
