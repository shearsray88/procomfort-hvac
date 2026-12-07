import Image from 'next/image';
import Link from 'next/link';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import { Anatomy, RepairQuiz, Checklist } from '@/components/HeatingTools';
import { SERVICES_HEAT, SITE } from '@/lib/site';
import techImg from '@/public/images/tech-furnace.webp';
import nightImg from '@/public/images/emergency-night.webp';
import thermoImg from '@/public/images/thermostat-wall.webp';

export default function Heating() {
  return (
    <>
      <Seo
        title="Furnace repair and heating in Denver | ProComfort HVAC"
        description="Furnace repair, replacement and heat pumps across Denver and the Front Range. Same-day visits, a cold-night checklist and a repair-or-replace helper."
        path="/heating"
      />

      <PageHero
        img={techImg}
        alt="A technician in a green jacket checking a furnace in a clean basement"
        eyebrow="Heating"
        title="Heating, done right the first time"
        lead="Furnaces, heat pumps and boilers for Colorado winters. We find the cause, show you what we found and give the price in writing before we start."
      >
        <Link className="btn btn-cu" href="/book?need=heating">Book heating service</Link>
        <a className="btn btn-ghost" href={'tel:' + SITE.tel}>Call {SITE.phone}</a>
      </PageHero>

      <section className="sec sec-light" aria-labelledby="h-anat">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Know your furnace</p>
            <h2 id="h-anat">Five parts worth knowing</h2>
            <p>Tap a number to see what each part does and what we check on every visit.</p>
          </div>
          <Anatomy />
        </div>
      </section>

      <section className="sec sec-dark" aria-labelledby="h-quiz">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Repair or replace</p>
            <h2 id="h-quiz">Is your furnace worth fixing?</h2>
            <p>Five quick questions give you our honest read before you spend anything.</p>
          </div>
          <RepairQuiz />
        </div>
      </section>

      <section className="split rev" aria-labelledby="h-chk">
        <div className="split-copy light" data-rv>
          <p className="eyebrow">Before you call</p>
          <h2 id="h-chk">Cold house? Try this first</h2>
          <p>Four checks that solve a surprising share of no-heat calls. If they do not, you will have already told us what we need to know.</p>
          <Checklist />
        </div>
        <div className="split-img">
          <Image src={nightImg} alt="A service van parked on a snowy street at night in front of a house with a lit porch" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className="sec sec-light" aria-labelledby="h-srv">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">What we do</p>
            <h2 id="h-srv">Heating services and starting prices</h2>
            <p>Starting prices for typical homes. You always get the exact price in writing before work begins.</p>
          </div>
          <ul className="rows" data-rv>
            {SERVICES_HEAT.map((s) => (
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
        <Image src={thermoImg} alt="A copper-ringed smart thermostat on a warm plaster wall with a fireplace behind" fill sizes="100vw" className="cta-img" />
        <span className="cta-shade" />
        <div className="wrap cta-in" data-rv>
          <h2 id="h-cta">Let the house be warm again</h2>
          <p>Book a visit in under a minute. We confirm by text.</p>
          <div className="row">
            <Link className="btn btn-cu" href="/book?need=heating">Book heating service</Link>
            <Link className="btn btn-ghost" href="/maintenance-club">Join the Maintenance Club</Link>
          </div>
        </div>
      </section>
    </>
  );
}
