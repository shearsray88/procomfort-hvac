import Image from 'next/image';
import Link from 'next/link';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { SeerCalc } from '@/components/CoolingTools';
import { SERVICES_COOL, SITE } from '@/lib/site';
import condImg from '@/public/images/condenser-outdoor.webp';
import coolImg from '@/public/images/cooling-living.webp';
import rangeImg from '@/public/images/frontrange-view.webp';
import summerImg from '@/public/images/hero-summer.webp';

const SIGNS = [
  { t: 'Warm air from the vents', d: 'The system runs but the house will not cool. Often low refrigerant, a dirty coil or a failing part. Turn it off and call before it damages the compressor.' },
  { t: 'Ice on the pipes or indoor unit', d: 'Usually restricted airflow or low refrigerant. Switch to fan only to melt it, replace the filter, and book a visit if it comes back.' },
  { t: 'Water near the indoor unit', d: 'A clogged condensate drain. A quick clean now prevents ceiling and floor damage later.' },
  { t: 'Loud or rattling outdoor unit', d: 'Loose panels are easy. Grinding or squealing is not, so shut it off and call us before a small problem becomes a compressor.' },
  { t: 'Bills climbing with no change in habits', d: 'Efficiency drops slowly as a system ages. A tune-up shows whether it is repairable or time to compare options.' },
];

const FACTS = [
  { k: '5,280 ft', t: 'Thin air, less capacity', d: 'Air at a mile high is about 17 percent thinner, so equipment moves less heat. We size for it.' },
  { k: 'Dry air', t: 'Less humidity, more dust', d: 'Cooling here is mostly about temperature, and filters clog faster. Check them more often.' },
  { k: 'Hail', t: 'Storm season is real', d: 'Outdoor units take hits from hail. After a big storm, we check fins and coils before they cost you.' },
];

export default function Cooling() {
  return (
    <>
      <Seo
        title="AC repair and cooling in Denver | ProComfort HVAC"
        description="AC repair, replacement, heat pumps and mini-splits for Denver and the Front Range. Systems sized for Colorado altitude, with a free efficiency savings calculator."
        path="/cooling"
      />

      <PageHero
        side="r"
        img={condImg}
        alt="A light gray outdoor air conditioner unit beside dark green siding with mountains in the distance"
        eyebrow="Cooling"
        title="Cool, quiet and built for the thin air"
        lead="AC repair, replacement and mini-splits for Colorado summers. Systems sized for altitude and dry air, installed neatly, priced in writing."
      >
        <Link className="btn btn-cu" href="/book?need=cooling">Book cooling service</Link>
        <a className="btn btn-ghost" href={'tel:' + SITE.tel}>Call {SITE.phone}</a>
      </PageHero>

      <section className="sec sec-dark" aria-labelledby="h-seer">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Efficiency savings</p>
            <h2 id="h-seer">What a newer AC could save you</h2>
            <p>Compare your current efficiency rating with a new system and see the ten-year difference on cooling.</p>
          </div>
          <SeerCalc />
        </div>
      </section>

      <section className="sticky" aria-labelledby="h-signs">
        <div className="sticky-img">
          <Image src={coolImg} alt="A bright living room kept cool on a hot summer afternoon" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="sticky-copy">
          <p className="eyebrow" data-rv>Heat-wave readiness</p>
          <h2 id="h-signs" data-rv>Five signs your AC is struggling</h2>
          <ol className="signs">
            {SIGNS.map((s, i) => (
              <li key={s.t} data-rv>
                <i>{i + 1}</i>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
          <Link className="btn btn-cu" href="/book?need=cooling">Book a cooling visit</Link>
        </div>
      </section>

      <section className="denver" aria-labelledby="h-den">
        <Image src={rangeImg} alt="The Front Range at golden hour with snow-dusted peaks above the suburbs" fill sizes="100vw" className="denver-img" />
        <span className="denver-shade" />
        <div className="wrap denver-in">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Colorado cooling</p>
            <h2 id="h-den">Why Denver AC is different</h2>
          </div>
          <div className="facts">
            {FACTS.map((f) => (
              <div key={f.t} data-rv>
                <b>{f.k}</b>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-light" aria-labelledby="h-srv">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">What we do</p>
            <h2 id="h-srv">Cooling services and starting prices</h2>
            <p>Starting prices for typical homes. You always get the exact price in writing before work begins.</p>
          </div>
          <ul className="rows" data-rv>
            {SERVICES_COOL.map((s) => (
              <li key={s.name}>
                <div><b>{s.name}</b><span>{s.note}</span></div>
                <em>{s.time}</em>
                <strong>from {s.price}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta" aria-labelledby="h-cta">
        <Image src={summerImg} alt="A home on a bright summer afternoon with the mountains behind" fill sizes="100vw" className="cta-img" />
        <span className="cta-shade" />
        <div className="wrap cta-in" data-rv>
          <h2 id="h-cta">Stay cool through the hottest week</h2>
          <p>Book a visit in under a minute. We confirm by text.</p>
          <div className="row">
            <Link className="btn btn-cu" href="/book?need=cooling">Book cooling service</Link>
            <Link className="btn btn-ghost" href="/maintenance-club">Join the Maintenance Club</Link>
          </div>
        </div>
      </section>
    </>
  );
}
