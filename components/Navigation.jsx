import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { NAV, SITE } from '@/lib/site';

export default function Navigation() {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    return () => document.documentElement.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={'nav' + (solid || pathname === '/book' ? ' is-solid' : '') + (open ? ' is-open' : '')}>
      <div className="nav-in">
        <Link href="/" className="nav-logo" aria-label="ProComfort HVAC home"><Logo /></Link>
        <nav className="nav-links" aria-label="Main">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'on' : ''} aria-current={pathname === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
          <a href="/app" className="nav-app">Customer app</a>
        </nav>
        <div className="nav-cta">
          <a className="nav-tel" href={'tel:' + SITE.tel}>{SITE.phone}</a>
          <Link href="/book" className="btn btn-cu btn-sm">Book a visit</Link>
        </div>
        <button className="nav-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div className="nav-sheet" aria-hidden={!open}>
        {NAV.map((l) => (
          <Link key={l.href} href={l.href} className={pathname === l.href ? 'on' : ''} tabIndex={open ? 0 : -1}>{l.label}</Link>
        ))}
        <a href="/app" tabIndex={open ? 0 : -1}>Customer app</a>
        <Link href="/book" className="btn btn-cu" tabIndex={open ? 0 : -1}>Book a visit</Link>
        <a href={'tel:' + SITE.tel} className="nav-sheet-tel" tabIndex={open ? 0 : -1}>{SITE.phone}</a>
      </div>
    </header>
  );
}
