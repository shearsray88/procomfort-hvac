import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Seo from '@/components/Seo';
import Thermostat from '@/components/Thermostat';
import SizeCalc from '@/components/SizeCalc';
import Faq from '@/components/Faq';
import AreaMap from '@/components/AreaMap';
import BookingFlow from '@/components/BookingFlow';
import { FAQ_HOME, SITE } from '@/lib/site';
import { useEta } from '@/lib/hooks';
import winter from '@/public/images/hero-winter.webp';
import summer from '@/public/images/hero-summer.webp';
import heatImg from '@/public/images/heating-living.webp';
import coolImg from '@/public/images/cooling-living.webp';
import installImg from '@/public/images/install-system.webp';
import filterImg from '@/public/images/maintenance-filter.webp';
import doorImg from '@/public/images/booking-door.webp';

const COPY = {
  cold: {
    h: 'Cold outside. Warm and steady inside.',
    p: 'Furnace repair, replacement and same-night help across Denver and the Front Range.',
    cta: 'Book heating service', href: '/book?need=heating', more: 'See heating', moreHref: '/heating',
  },
  mild: {
    h: 'Mild week. A good time for a tune-up.',
    p: 'Catch small problems before the first cold snap or heat wave. Two visits a year keep both systems ready.',
    cta: 'Book a tune-up', href: '/book?need=tuneup', more: 'Maintenance Club', moreHref: '/maintenance-club',
  },
  hot: {
    h: 'Hot out there. Cool and quiet inside.',
    p: 'AC repair and replacement sized for Colorado altitude, with same-day help on the hottest days.',
    cta: 'Book cooling service', href: '/book?need=cooling', more: 'See cooling', moreHref: '/cooling',
  },
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function Home() {
  const [temp, setTemp] = useState(28);
  const eta = useEta();
  const band = temp < 48 ? 'cold' : temp < 65 ? 'mild' : 'hot';
  const c = COPY[band];
  const t = clamp((temp - 44) / 22);
  const s = t * t * (3 - 2 * t);

  return (
    <>
      <Seo
        title="ProComfort HVAC | Denver heating, cooling and maintenance"
        description="Heating, cooling and yearly maintenance for Denver and the Front Range homes. Same-day help, upfront written pricing, and a free system sizing tool."
        path="/"
      />

      {/* 1. Thermostat hero */}
      <section className="hero" data-band={band}>
        <div className="hero-bg" aria-hidden="true">
          <Image src={winter} alt="" fill priority sizes="100vw" />
          <div className="hero-sum" style={{ opacity: s }}><Image src={summer} alt="" fill sizes="100vw" /></div>
          <span className="hero-shade" />
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">Denver heating and cooling</p>
            <h1 key={band} className="swap">{c.h}</h1>
            <p className="hero-p swap">{c.p}</p>
            <div className="hero-cta">
              <Link className="btn btn-cu" href={c.href}>{c.cta}</Link>
              <Link className="btn btn-ghost" href={c.moreHref}>{c.more}</Link>
            </div>
          </div>
          <div className="hero-dial">
            <Thermostat value={temp} onChange={setTemp} />
            <p className="hero-hint">Drag the dial to change the weather</p>
          </div>
        </div>
      </section>

      {/* 2. Emergency strip */}
      <section className="strip" aria-label="Emergency service">
        <div className="wrap strip-in">
          <p className="strip-l"><span className="live" aria-hidden="true" /><b>No heat or no cooling? We are rolling.</b></p>
          <p className="strip-eta"><span>Typical arrival right now</span><b>{eta.lo} to {eta.hi} min</b><i>{eta.label}</i></p>
          <div className="strip-r">
            <a className="btn btn-cu" href={'tel:' + SITE.tel}>Call {SITE.phone}</a>
            <Link className="btn btn-ghost" href="/book?need=heating">Book online</Link>
          </div>
        </div>
      </section>

      {/* 3. Service panels */}
      <section className="panel r lt" aria-labelledby="p-heat">
        <Image src={heatImg} alt="A warm living room on a snowy evening with a gas fireplace" fill sizes="100vw" className="panel-img" />
        <span className="panel-shade r" />
        <div className="wrap panel-in" data-rv>
          <p className="eyebrow">Heating</p>
          <h2 id="p-heat">Heat that is ready before the cold snap</h2>
          <p>When the first freeze hits, everyone calls at once. We repair what can be saved, replace what cannot, and size every new furnace for Colorado altitude.</p>
          <ul className="lines">
            <li><b>Furnace repair</b><span>Most fixed on the first visit</span></li>
            <li><b>Furnace replacement</b><span>High efficiency, installed in a day</span></li>
            <li><b>Cold-climate heat pumps</b><span>Heating and cooling from one system</span></li>
          </ul>
          <Link className="btn btn-cu" href="/heating">Explore heating</Link>
        </div>
      </section>

      <section className="panel l lt" aria-labelledby="p-cool">
        <Image src={coolImg} alt="A bright, cool living room with sunlight and a glass of ice water" fill sizes="100vw" className="panel-img" />
        <span className="panel-shade l" />
        <div className="wrap panel-in" data-rv>
          <p className="eyebrow">Cooling</p>
          <h2 id="p-cool">Cool, quiet and sized for the thin air</h2>
          <p>Air conditioning works differently a mile up. We design for altitude, dry air and hot afternoons, so the house stays comfortable without a system that is too big or too loud.</p>
          <ul className="lines">
            <li><b>AC repair</b><span>Diagnostics applied to the repair</span></li>
            <li><b>AC replacement</b><span>Matched to your home, not a guess</span></li>
            <li><b>Ductless mini-splits</b><span>For additions and older homes</span></li>
          </ul>
          <Link className="btn btn-cu" href="/cooling">Explore cooling</Link>
        </div>
      </section>

      <section className="panel r lt" aria-labelledby="p-new">
        <Image src={installImg} alt="A newly installed furnace and air handler with neat copper lines" fill sizes="100vw" className="panel-img" />
        <span className="panel-shade r" />
        <div className="wrap panel-in" data-rv>
          <p className="eyebrow">New systems</p>
          <h2 id="p-new">Installed neatly, priced in writing</h2>
          <p>Straight copper, sealed ducts, labeled lines and a clean utility space when we leave. You see the full price before we start and you decide.</p>
          <Link className="btn btn-sp" href="#size">Size your system</Link>
        </div>
      </section>

      {/* 4. Sizing */}
      <section className="sec sec-dark" id="size" aria-labelledby="h-size">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">System sizing</p>
            <h2 id="h-size">Size a new system in a minute</h2>
            <p>Move the sliders to see what a home like yours usually needs in Colorado, with a typical installed price range.</p>
          </div>
          <SizeCalc />
        </div>
      </section>

      {/* 5. Club teaser */}
      <section className="split" aria-labelledby="h-club">
        <div className="split-copy" data-rv>
          <p className="eyebrow">Maintenance Club</p>
          <h2 id="h-club">Two visits a year. Priority when it counts.</h2>
          <p>A fall furnace check and a spring AC check catch most problems while they are still small, and members go first on the coldest nights.</p>
          <ul className="ticks">
            <li>21-point tune-up, twice a year</li>
            <li>Priority scheduling and no after-hours fees</li>
            <li>Discounts on repairs, written report with photos</li>
          </ul>
          <p className="split-price"><b>From $189</b> a year</p>
          <div className="row">
            <Link className="btn btn-cu" href="/maintenance-club">See the plans</Link>
            <Link className="btn btn-ghost" href="/book?need=club">Join now</Link>
          </div>
        </div>
        <div className="split-img">
          <Image src={filterImg} alt="A technician in green gloves replacing a furnace filter" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="sec sec-light" aria-labelledby="h-faq">
        <div className="wrap faq-grid">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Straight answers</p>
            <h2 id="h-faq">Questions Denver homeowners ask us</h2>
            <p>The honest answers we give at the kitchen table. Not on the list? Call and ask.</p>
            <a className="btn btn-sp" href={'tel:' + SITE.tel}>{SITE.phone}</a>
          </div>
          <Faq items={FAQ_HOME} />
        </div>
      </section>

      {/* 7. Map */}
      <section className="sec sec-dark" aria-labelledby="h-area">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Service area</p>
            <h2 id="h-area">All along the Front Range</h2>
            <p>Pick a city to see the typical arrival time for a technician right now.</p>
          </div>
          <AreaMap />
        </div>
      </section>

      {/* 8. Booking */}
      <section className="bkband" id="book" aria-labelledby="h-book">
        <div className="bkband-img">
          <Image src={doorImg} alt="A spruce green front door with a copper handle on a frosty morning" fill sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
        <div className="bkband-form">
          <p className="eyebrow">Book a visit</p>
          <h2 id="h-book">Tell us what is going on</h2>
          <BookingFlow compact />
        </div>
      </section>
    </>
  );
}
