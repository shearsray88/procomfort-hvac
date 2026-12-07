import Link from 'next/link';
import { useMemo, useState } from 'react';
import { money } from '@/lib/hooks';

const MONTHS = [
  ['Jan', 'Peak heating', 'Furnaces work hardest and cold-snap calls pile up. Priority members are scheduled first.'],
  ['Feb', 'Peak heating', 'The coldest stretch. A tuned furnace in October rarely has a problem now.'],
  ['Mar', 'Shoulder season', 'Weather swings wildly. Good time to swap filters and test the thermostat.'],
  ['Apr', 'AC tune-up', 'Club visit: coil, drain and refrigerant checks so cooling is ready before the first hot day.'],
  ['May', 'Cooling starts', 'First warm weeks. Members are already checked and running clean.'],
  ['Jun', 'Cooling', 'Long sunny days. A clean outdoor unit and clear drain prevent most summer calls.'],
  ['Jul', 'Peak cooling', 'AC runs hard at altitude. Priority dispatch matters most on the hottest afternoons.'],
  ['Aug', 'Peak cooling', 'Hail and storm season. We check outdoor units for damage after big storms.'],
  ['Sep', 'Shoulder season', 'Cooling winds down. Replace filters before heat season starts.'],
  ['Oct', 'Furnace tune-up', 'Club visit: burner, heat exchanger, vent and safety checks before the first freeze.'],
  ['Nov', 'Heating starts', 'First cold nights. Members are checked and covered.'],
  ['Dec', 'Heating', 'Holiday cold snaps. The busiest nights for emergency calls.'],
];
const VISIT = new Set([3, 9]);

export function YearWheel() {
  const [m, setM] = useState(9);
  const R = 128, C = 160;
  const seg = MONTHS.map((x, i) => {
    const a0 = -90 + i * 30 + 1.8, a1 = -90 + (i + 1) * 30 - 1.8;
    const p = (a, r) => [C + r * Math.cos((a * Math.PI) / 180), C + r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R);
    const [lx, ly] = p((a0 + a1) / 2, R + 26);
    return { i, d: `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, lx, ly, name: x[0] };
  });
  const cur = MONTHS[m];
  return (
    <div className="wheel">
      <svg viewBox="0 0 320 320" role="group" aria-label="Year at a glance: Club visits in April and October">
        {seg.map((s) => (
          <g key={s.i} className={'wh-s' + (VISIT.has(s.i) ? ' visit' : '') + (s.i === m ? ' on' : '')} tabIndex={0} role="button" aria-label={MONTHS[s.i][0] + ': ' + MONTHS[s.i][1]} aria-pressed={s.i === m}
             onClick={() => setM(s.i)} onMouseEnter={() => setM(s.i)} onFocus={() => setM(s.i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setM(s.i); } }}>
            <path d={s.d} className="wh-hit" />
            <path d={s.d} className="wh-arc" />
            <text x={s.lx} y={s.ly + 4} textAnchor="middle">{s.name}</text>
          </g>
        ))}
        <circle cx={C} cy={C} r="86" className="wh-core" />
        <text x={C} y={C - 8} textAnchor="middle" className="wh-m">{cur[0]}</text>
        <text x={C} y={C + 14} textAnchor="middle" className="wh-k">{cur[1]}</text>
      </svg>
      <div className="wheel-txt" aria-live="polite">
        <p className="eyebrow">{VISIT.has(m) ? 'Club visit month' : 'Your year in Colorado'}</p>
        <h3>{cur[1]}</h3>
        <p>{cur[2]}</p>
        <p className="wheel-key"><i /> Copper months are your two Club tune-ups.</p>
      </div>
    </div>
  );
}

const PLANS = [
  {
    id: 'essential', name: 'Essential', yr: 189, mo: 17, tag: 'Two tune-ups a year',
    perks: ['Spring AC and fall furnace tune-up, 21 points each', '10% off repairs', 'Written report with photos', 'Filter change at every visit'],
  },
  {
    id: 'priority', name: 'Priority', yr: 289, mo: 25, tag: 'Everything in Essential, plus', best: true,
    perks: ['Priority scheduling on cold nights and hot afternoons', '15% off repairs', 'No after-hours or weekend fees', 'Second system added for a flat monthly amount'],
  },
];

export function Plans() {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="plans">
      <div className="plans-toggle" role="radiogroup" aria-label="Billing">
        <button type="button" role="radio" aria-checked={!yearly} className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" role="radio" aria-checked={yearly} className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly <em>save up to $15</em></button>
      </div>
      <div className="plans-rows">
        {PLANS.map((p) => (
          <div className={'plan' + (p.best ? ' best' : '')} key={p.id}>
            <div className="plan-h">
              <h3>{p.name}{p.best ? <em>Most chosen on cold nights</em> : null}</h3>
              <p>{p.tag}</p>
            </div>
            <ul>{p.perks.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="plan-p">
              <b>{money(yearly ? p.yr : p.mo)}</b><span>{yearly ? 'per year' : 'per month'}</span>
              <Link href="/book?need=club" className={'btn ' + (p.best ? 'btn-cu' : 'btn-ghost')}>Join {p.name}</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClubValue() {
  const [n, setN] = useState(1);
  const [cost, setCost] = useState(480);
  const r = useMemo(() => {
    const tune = 258; // two visits at the standalone price
    const ess = tune + n * cost * 0.1;
    const pri = tune + n * cost * 0.15 + (n > 0 ? 150 : 0);
    return { ess, pri };
  }, [n, cost]);
  return (
    <div className="cval">
      <div className="cval-form">
        <label className="range">
          <span className="lbl">Repairs in a typical year <b>{n}</b></span>
          <input type="range" min="0" max="3" step="1" value={n} onChange={(e) => setN(+e.target.value)} aria-label="Repairs per year" />
          <span className="range-ends"><i>0</i><i>3</i></span>
        </label>
        <label className="range">
          <span className="lbl">Average repair cost <b>{money(cost)}</b></span>
          <input type="range" min="150" max="1500" step="10" value={cost} onChange={(e) => setCost(+e.target.value)} aria-label="Average repair cost" />
          <span className="range-ends"><i>$150</i><i>$1,500</i></span>
        </label>
      </div>
      <div className="cval-out" aria-live="polite">
        <div><span>Essential value</span><b>{money(r.ess)}</b><em>for {money(189)} a year</em></div>
        <div><span>Priority value</span><b>{money(r.pri)}</b><em>for {money(289)} a year</em></div>
        <p className="calc-note">Value counts two tune-ups at their standalone price, the repair discount and, for Priority, one waived after-hours fee when you have at least one repair.</p>
      </div>
    </div>
  );
}
