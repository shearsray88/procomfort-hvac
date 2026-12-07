import Link from 'next/link';
import { useMemo, useState } from 'react';
import { money, roundTo } from '@/lib/hooks';

const FLOORS = [
  { id: 1, label: '1 floor', f: 1.05 },
  { id: 2, label: '2 floors', f: 1 },
  { id: 3, label: '3 floors', f: 0.96 },
];
const WINDOWS = [
  { id: 'few', label: 'Few', c: 0.92, h: 0.95 },
  { id: 'avg', label: 'Average', c: 1, h: 1 },
  { id: 'lots', label: 'Lots of glass', c: 1.1, h: 1.08 },
];
const ELEV = [
  { id: 4500, label: 'Plains', sub: 'under 5,000 ft' },
  { id: 5300, label: 'Denver metro', sub: 'about 5,300 ft' },
  { id: 7000, label: 'Foothills', sub: '6,000 ft and up' },
];

function Seg({ label, items, value, onChange, sub }) {
  return (
    <div className="seg-wrap">
      <span className="lbl" id={'sg-' + label}>{label}</span>
      <div className="seg" role="radiogroup" aria-labelledby={'sg-' + label}>
        {items.map((it) => (
          <button key={it.id} type="button" role="radio" aria-checked={value === it.id} className={value === it.id ? 'on' : ''} onClick={() => onChange(it.id)}>
            {it.label}
            {sub && it.sub ? <small>{it.sub}</small> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function Ring({ pct, big, small, tone }) {
  const C = 2 * Math.PI * 54;
  const off = C * (1 - Math.max(0.04, Math.min(1, pct)));
  return (
    <div className={'ring ' + tone}>
      <svg viewBox="0 0 132 132" aria-hidden="true">
        <circle cx="66" cy="66" r="54" className="ring-t" />
        <circle cx="66" cy="66" r="54" className="ring-p" strokeDasharray={C} strokeDashoffset={off} transform="rotate(-90 66 66)" />
      </svg>
      <div className="ring-c"><b>{big}</b><span>{small}</span></div>
    </div>
  );
}

export default function SizeCalc() {
  const [sq, setSq] = useState(2200);
  const [fl, setFl] = useState(2);
  const [wn, setWn] = useState('avg');
  const [el, setEl] = useState(5300);

  const r = useMemo(() => {
    const f = FLOORS.find((x) => x.id === fl).f;
    const w = WINDOWS.find((x) => x.id === wn);
    const coolBtu = sq * 15 * f * w.c * (1 + 0.01 * (el / 1000));
    const tons = Math.min(5, Math.max(1.5, roundTo(coolBtu / 12000, 0.5)));
    const heat = (sq * 28 * f * w.h) / 0.96 / (1 - 0.04 * ((el - 2000) / 1000));
    const kbtu = Math.min(140, Math.max(40, Math.ceil(heat / 1000 / 20) * 20));
    return {
      tons, kbtu,
      acLo: roundTo(4800 + 1100 * tons, 100), acHi: roundTo(6200 + 1900 * tons, 100),
      fuLo: roundTo(3200 + 35 * kbtu, 100), fuHi: roundTo(4600 + 55 * kbtu, 100),
    };
  }, [sq, fl, wn, el]);

  return (
    <div className="calc">
      <div className="calc-in">
        <div className="calc-form">
          <label className="range">
            <span className="lbl">Home size <b>{sq.toLocaleString('en-US')} sq ft</b></span>
            <input type="range" min="600" max="5000" step="50" value={sq} onChange={(e) => setSq(+e.target.value)} aria-label="Home size in square feet" />
            <span className="range-ends"><i>600</i><i>5,000</i></span>
          </label>
          <Seg label="Floors" items={FLOORS} value={fl} onChange={setFl} />
          <Seg label="Windows" items={WINDOWS} value={wn} onChange={setWn} />
          <Seg label="Elevation" items={ELEV} value={el} onChange={setEl} sub />
        </div>
        <div className="calc-out" aria-live="polite">
          <div className="calc-rings">
            <div>
              <Ring pct={r.tons / 5} big={r.tons.toFixed(1)} small="tons" tone="cool" />
              <h3>Air conditioning</h3>
              <p className="price">{money(r.acLo)} to {money(r.acHi)}</p>
            </div>
            <div>
              <Ring pct={r.kbtu / 140} big={r.kbtu + 'k'} small="BTU input" tone="heat" />
              <h3>Furnace</h3>
              <p className="price">{money(r.fuLo)} to {money(r.fuHi)}</p>
            </div>
          </div>
          <p className="calc-note">
            Colorado thin air lowers what equipment can deliver, so a system sized at sea level runs short here. This is a planning estimate; a technician confirms it with a load calculation at your home.
          </p>
          <Link href="/book?need=install" className="btn btn-cu">Get an exact quote</Link>
        </div>
      </div>
    </div>
  );
}
