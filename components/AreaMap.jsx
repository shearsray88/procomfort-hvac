import Link from 'next/link';
import { useState } from 'react';
import { CITIES } from '@/lib/site';
import { useEta } from '@/lib/hooks';

const ZONE = { hq: 'Our Denver dispatch', core: 'Core service zone', outer: 'Extended service zone' };

export default function AreaMap() {
  const [sel, setSel] = useState('Denver');
  const eta = useEta();
  const city = CITIES.find((c) => c.n === sel);
  const add = city.z === 'outer' ? 15 : 0;
  const lo = eta.lo + add, hi = eta.hi + add;

  return (
    <div className="area-in">
      <div className="map">
        <svg viewBox="150 70 640 560" role="img" aria-label="Sketch map of the Denver and Front Range service area">
          <defs>
            <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f0f6f8" stopOpacity=".34" />
              <stop offset="1" stopColor="#f0f6f8" stopOpacity=".04" />
            </linearGradient>
            <radialGradient id="glow" cx="530" cy="330" r="420" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#c9794a" stopOpacity=".22" />
              <stop offset="1" stopColor="#c9794a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1000" height="640" fill="url(#glow)" />
          {/* mountains */}
          <path d="M0 0H215l-22 52 34 40-30 46 40 44-34 56 38 50-30 62 36 52-28 60 30 78H0Z" fill="url(#mt)" />
          <path d="M215 0l-22 52 34 40-30 46 40 44-34 56 38 50-30 62 36 52-28 60 30 78" fill="none" stroke="#e8f1f4" strokeOpacity=".4" strokeWidth="1.4" />
          <text x="190" y="330" className="map-mt">Rocky Mountains</text>
          {/* roads */}
          <path d="M575 18C560 120 548 220 536 330C528 420 540 520 578 624" className="map-rd" />
          <path d="M215 292C330 300 420 322 536 330C650 338 790 322 960 300" className="map-rd" />
          <path d="M730 70C790 200 800 360 770 520" className="map-rd map-rd2" />
          <text x="586" y="100" className="map-rl">I-25</text>
          <text x="740" y="302" className="map-rl">I-70</text>
          {/* service rings */}
          <circle cx="530" cy="330" r="232" className="map-ring" />
          <circle cx="530" cy="330" r="340" className="map-ring map-ring2" />
          {CITIES.map((c) => {
            const on = c.n === sel;
            return (
              <g key={c.n} className={'map-c ' + c.z + (on ? ' on' : '')} transform={`translate(${c.x} ${c.y})`}
                 role="button" tabIndex={0} aria-label={c.n + ', ' + ZONE[c.z]} aria-pressed={on}
                 onClick={() => setSel(c.n)} onMouseEnter={() => setSel(c.n)} onFocus={() => setSel(c.n)}
                 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(c.n); } }}>
                {c.z === 'hq' ? <circle r="22" className="map-pulse" /> : null}
                <circle r={c.z === 'hq' ? 9 : 6} className="map-dot" />
                <circle r="22" className="map-hit" />
                <text x="12" y="4" className="map-t">{c.n}</text>
              </g>
            );
          })}
        </svg>
        <span className="map-note">Sketch map, not to scale</span>
      </div>

      <div className="area-side">
        <p className="eyebrow">Selected</p>
        <h3 className="area-city">{city.n}</h3>
        <p className="area-zone">{ZONE[city.z]}</p>
        <p className="area-eta">
          <b>{lo} to {hi} min</b>
          <span>typical arrival right now ({eta.label.toLowerCase()})</span>
        </p>
        <ul className="area-list" aria-label="All service cities">
          {CITIES.map((c) => (
            <li key={c.n}><button type="button" className={c.n === sel ? 'on' : ''} onClick={() => setSel(c.n)}>{c.n}</button></li>
          ))}
        </ul>
        <p className="area-foot">Not on the list? Many nearby towns are covered too. <Link href="/book">Tell us your zip code</Link> and we confirm.</p>
      </div>
    </div>
  );
}
