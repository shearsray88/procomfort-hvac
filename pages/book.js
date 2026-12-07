import Image from 'next/image';
import Seo from '@/components/Seo';
import BookingFlow from '@/components/BookingFlow';
import { SITE } from '@/lib/site';
import doorImg from '@/public/images/booking-door.webp';

export default function Book() {
  return (
    <>
      <Seo
        title="Book a visit | ProComfort HVAC Denver"
        description="Book a heating, cooling or tune-up visit with ProComfort HVAC in four quick steps. Price in writing before work starts. Emergency line open 24 hours."
        path="/book"
      />
      <section className="bkpage">
        <div className="bkpage-img">
          <Image src={doorImg} alt="A spruce green front door with a copper handle on a frosty morning" fill priority sizes="(max-width: 900px) 100vw, 44vw" />
        </div>
        <div className="bkpage-form">
          <p className="eyebrow">Book a visit</p>
          <h1>Tell us what is going on</h1>
          <BookingFlow />
          <p className="bk-alt">Prefer to talk? Call <a href={'tel:' + SITE.tel}>{SITE.phone}</a>, open 24 hours.</p>
        </div>
      </section>
    </>
  );
}
