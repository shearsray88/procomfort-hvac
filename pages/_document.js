import { Html, Head, Main, NextScript } from 'next/document';
import { SITE } from '@/lib/site';

const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r&&!sessionStorage.getItem('pc-open'))d.classList.add('pc-opening');}catch(e){}})();`;

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: SITE.name,
  description: 'Heating, cooling and maintenance plans for homes in Denver and across the Front Range.',
  url: SITE.url,
  telephone: SITE.tel,
  email: SITE.email,
  image: SITE.url + '/og-image.jpg',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: ['Denver', 'Aurora', 'Lakewood', 'Arvada', 'Westminster', 'Thornton', 'Boulder', 'Littleton', 'Highlands Ranch', 'Parker', 'Castle Rock'].map((n) => ({ '@type': 'City', name: n })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'HVAC services',
    itemListElement: ['Furnace repair', 'Furnace replacement', 'AC repair', 'AC replacement', 'Heat pump installation', 'Maintenance Club'].map((n) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: n },
    })),
  },
};

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0a1b17" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="ProComfort HVAC" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="ProComfort HVAC" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
