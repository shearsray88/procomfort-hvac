import Image from 'next/image';
import Link from 'next/link';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import { Mark } from '@/components/Logo';
import { YearWheel, Plans, ClubValue } from '@/components/ClubTools';
import { FAQ_CLUB } from '@/lib/site';
import filterImg from '@/public/images/maintenance-filter.webp';
import thermoImg from '@/public/images/thermostat-wall.webp';

const POINTS = [
  { h: 'Heating visit (fall)', l: ['Burner and ignition test', 'Heat exchanger inspection with camera', 'Vent and flue check', 'Carbon monoxide test', 'Blower and belt check', 'Thermostat calibration', 'Filter change'] },
  { h: 'Cooling visit (spring)', l: ['Coil and drain cleaning', 'Refrigerant pressure check', 'Capacitor and contactor test', 'Outdoor unit wash and fin check', 'Airflow and duct temperature split', 'Thermostat calibration', 'Filter change'] },
  { h: 'Every visit', l: ['Electrical connections tightened', 'Safety switches tested', 'Photos of what we found', 'Written report in your app', 'Questions answered, no pressure'] },
];

export default function Club() {
  return (
    <>
      <Seo
        title="Maintenance Club for Denver homes | ProComfort HVAC"
        description="Two tune-ups a year, priority dispatch and repair discounts for Denver homes. Plans from $189 a year. See your Colorado year at a glance and what each visit covers."
        path="/maintenance-club"
      />

      <PageHero
        img={filterImg}
        alt="Gloved hands replacing a pleated furnace filter beside a copper-handled screwdriver"
        eyebrow="Maintenance Club"
        title="Two visits a year keep the house running"
        lead="A fall furnace check and a spring AC check catch most problems while they are small. Members go first when the weather turns."
        aside={
          <div className="mcard" aria-hidden="true">
            <div className="mcard-top"><Mark size={26} /><span>ProComfort Club</span></div>
            <div className="mcard-mid"><small>Member</small><b>Jordan Ellis</b></div>
            <div className="mcard-bot"><span>Priority</span><span>Denver, CO</span></div>
          </div>
        }
      >
        <Link className="btn btn-cu" href="/book?need=club">Join the Club</Link>
        <a className="btn btn-ghost" href="#plans">See the plans</a>
      </PageHero>

      <section className="sec sec-dark" aria-labelledby="h-wheel">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Your year in Colorado</p>
            <h2 id="h-wheel">The two months that matter most</h2>
            <p>Tap any month to see what it means for your system, and where the Club visits fit.</p>
          </div>
          <YearWheel />
        </div>
      </section>

      <section className="sec sec-light" id="plans" aria-labelledby="h-plans">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Plans</p>
            <h2 id="h-plans">Pick the coverage that fits</h2>
            <p>Cancel any time. No contracts, no surprise fees.</p>
          </div>
          <Plans />
        </div>
      </section>

      <section className="sec sec-dark" aria-labelledby="h-val">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Is it worth it?</p>
            <h2 id="h-val">What membership is worth to your house</h2>
            <p>Adjust to your own repair history and see the value compared with the price.</p>
          </div>
          <ClubValue />
        </div>
      </section>

      <section className="sec sec-light" aria-labelledby="h-pts">
        <div className="wrap">
          <div className="sec-head" data-rv>
            <p className="eyebrow">What is in a visit</p>
            <h2 id="h-pts">21 points, checked and photographed</h2>
          </div>
          <div className="pts" data-rv>
            {POINTS.map((p) => (
              <div key={p.h}>
                <h3>{p.h}</h3>
                <ul className="ticks dk">{p.l.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark" aria-labelledby="h-cfaq">
        <div className="wrap faq-grid">
          <div className="sec-head" data-rv>
            <p className="eyebrow">Club questions</p>
            <h2 id="h-cfaq">Good to know before you join</h2>
          </div>
          <Faq items={FAQ_CLUB} />
        </div>
      </section>

      <section className="cta" aria-labelledby="h-cta">
        <Image src={thermoImg} alt="A copper-ringed smart thermostat on a warm plaster wall" fill sizes="100vw" className="cta-img" />
        <span className="cta-shade" />
        <div className="wrap cta-in" data-rv>
          <h2 id="h-cta">Start with a tune-up, stay for the peace of mind</h2>
          <p>Join in a minute. Your first visit is booked right after.</p>
          <div className="row">
            <Link className="btn btn-cu" href="/book?need=club">Join the Club</Link>
            <Link className="btn btn-ghost" href="/book?need=tuneup">Book one tune-up</Link>
          </div>
        </div>
      </section>
    </>
  );
}
