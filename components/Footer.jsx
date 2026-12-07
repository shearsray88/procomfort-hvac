import Link from 'next/link';
import Logo from './Logo';
import { NAV, SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Logo />
          <p>Heating and cooling for Denver and the Front Range. Upfront pricing, written before any work starts.</p>
        </div>
        <div className="foot-col">
          <h3>Visit</h3>
          {NAV.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/book">Book a visit</Link>
          <a href="/app">Customer app</a>
        </div>
        <div className="foot-col">
          <h3>Talk to us</h3>
          <a href={'tel:' + SITE.tel}>{SITE.phone}</a>
          <a href={'mailto:' + SITE.email}>{SITE.email}</a>
          <span>Emergency line open 24 hours</span>
        </div>
        <div className="foot-col">
          <h3>Safety first</h3>
          <span>If you smell gas or a carbon monoxide alarm sounds, leave the house and call 911 before you call us.</span>
        </div>
      </div>
      <div className="foot-barw"><div className="wrap foot-bar">
        <span>&copy; {new Date().getFullYear()} ProComfort HVAC</span>
        <span>Denver, Colorado</span>
      </div></div>
    </footer>
  );
}
