import { useMemo, useState } from 'react';
import { money } from '@/lib/hooks';

const CUR = [
  { id: 9, label: 'Older, 8 to 10' },
  { id: 12, label: '11 to 13' },
  { id: 14.5, label: '14 to 15' },
  { id: 16, label: '16 or higher' },
];
const NEW = [
  { id: 16, label: 'SEER 16' },
  { id: 18, label: 'SEER 18' },
  { id: 20, label: 'SEER 20' },
  { id: 24, label: 'SEER 24' },
];

export function SeerCalc() {
  const [cur, setCur] = useState(9);
  const [nw, setNw] = useState(18);
  const [bill, setBill] = useState(420);
  const r = useMemo(() => {
    const after = nw > cur ? bill * (cur / nw) : bill;
    return { after, save: bill - after, ten: (bill - after) * 10, pct: Math.round(((bill - after) / bill) * 100) };
  }, [cur, nw, bill]);
  return (
    <div className="seer">
      <div className="seer-form">
        <div className="seg-wrap">
          <span className="lbl" id="sc1">Your current AC (SEER rating)</span>
          <div className="seg" role="radiogroup" aria-labelledby="sc1">
            {CUR.map((c) => <button type="button" role="radio" aria-checked={cur === c.id} key={c.id} className={cur === c.id ? 'on' : ''} onClick={() => setCur(c.id)}>{c.label}</button>)}
          </div>
        </div>
        <div className="seg-wrap">
          <span className="lbl" id="sc2">New system</span>
          <div className="seg" role="radiogroup" aria-labelledby="sc2">
            {NEW.map((c) => <button type="button" role="radio" aria-checked={nw === c.id} key={c.id} className={nw === c.id ? 'on' : ''} onClick={() => setNw(c.id)}>{c.label}</button>)}
          </div>
        </div>
        <label className="range">
          <span className="lbl">Cooling cost per year <b>{money(bill)}</b></span>
          <input type="range" min="120" max="1200" step="10" value={bill} onChange={(e) => setBill(+e.target.value)} aria-label="Cooling cost per year" />
          <span className="range-ends"><i>$120</i><i>$1,200</i></span>
        </label>
      </div>
      <div className="seer-out" aria-live="polite">
        <div className="bars" aria-hidden="true">
          <div><span>Today</span><i style={{ width: '100%' }} /><b>{money(bill)}</b></div>
          <div><span>New</span><i className="n" style={{ width: Math.max(8, (r.after / bill) * 100) + '%' }} /><b>{money(r.after)}</b></div>
        </div>
        <p className="seer-big"><b>{money(r.ten)}</b><span>{r.save > 0 ? 'saved over 10 years on cooling alone (' + r.pct + '% less)' : 'Pick a higher SEER than your current system to see savings'}</span></p>
        <p className="calc-note">Estimate from the efficiency ratings only. Actual savings depend on your home, your habits and your utility rates. We put current rebates in writing on every quote.</p>
      </div>
    </div>
  );
}
