import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NEEDS, URGENCY, SITE } from '@/lib/site';

const AGES = ['Under 5 years', '5 to 10 years', '10 to 15 years', '15+ years', 'Not sure'];
const HOMES = ['House', 'Townhome', 'Condo', 'Other'];
const STEPS = ['Need', 'Timing', 'Home', 'You'];

function windowsFor(urgency) {
  if (urgency === 'now') return ['As soon as possible'];
  if (urgency === 'today') return ['Today, noon to 4 pm', 'Today, 4 pm to 8 pm'];
  if (urgency === 'flex') return ['Next available window'];
  const out = [];
  const d = new Date();
  for (let i = 1; i <= 5; i++) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    const name = x.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    out.push(name + ', 8 am to noon', name + ', noon to 4 pm');
  }
  return out;
}

const inArea = (zip) => /^\d{5}$/.test(zip) && +zip >= 80001 && +zip <= 80640;

export default function BookingFlow({ compact = false }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(null);
  const [f, setF] = useState({ need: '', urgency: '', zip: '', home: 'House', age: '', name: '', phone: '', email: '', win: '' });
  const [err, setErr] = useState('');
  const top = useRef(null);

  const set = (k, v) => { setF((p) => ({ ...p, [k]: v })); setErr(''); };

  useEffect(() => {
    if (!router.isReady) return;
    const n = router.query.need;
    if (n && NEEDS.some((x) => x.id === n)) {
      setF((p) => ({ ...p, need: n, urgency: n === 'club' || n === 'tuneup' || n === 'install' ? 'week' : p.urgency }));
      setStep(n === 'club' || n === 'tuneup' || n === 'install' ? 2 : 1);
    }
  }, [router.isReady, router.query.need]);

  const wins = useMemo(() => windowsFor(f.urgency), [f.urgency, step]); // eslint-disable-line
  useEffect(() => { if (f.urgency && !wins.includes(f.win)) setF((p) => ({ ...p, win: wins.length === 1 ? wins[0] : '' })); }, [wins]); // eslint-disable-line

  const next = () => {
    if (step === 0 && !f.need) return setErr('Choose what you need help with.');
    if (step === 1 && !f.urgency) return setErr('Choose how soon you need us.');
    if (step === 2) {
      if (!/^\d{5}$/.test(f.zip)) return setErr('Enter a 5 digit zip code.');
      if (!f.age) return setErr('Choose the age of your system, or Not sure.');
    }
    if (step === 3) {
      if (f.name.trim().length < 2) return setErr('Please add your name.');
      if (f.phone.replace(/\D/g, '').length < 10) return setErr('Please add a phone number we can text.');
      if (!f.win) return setErr('Choose a time window.');
      const ref = 'PC-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      const rec = { ...f, ref, at: Date.now() };
      try { localStorage.setItem('pc-booking', JSON.stringify(rec)); } catch (e) {}
      setDone(rec);
      if (top.current) top.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    setStep(step + 1);
  };
  const back = () => { setErr(''); setStep(Math.max(0, step - 1)); };
  const onKey = (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); next(); } };

  const need = NEEDS.find((n) => n.id === (done || f).need);
  const urg = URGENCY.find((u) => u.id === (done || f).urgency);

  if (done) {
    const urgent = done.urgency === 'now' && (done.need === 'heating' || done.need === 'cooling');
    return (
      <div className="bk bk-done" ref={top}>
        <p className="eyebrow">Request received</p>
        <h2>You are on the schedule, {done.name.split(' ')[0]}.</h2>
        <p className="bk-lede">We will text {done.phone} to confirm your window. Reference <b className="mono">{done.ref}</b>.</p>
        <dl className="bk-sum">
          <div><dt>Visit</dt><dd>{need ? need.label : ''}</dd></div>
          <div><dt>Timing</dt><dd>{done.win}</dd></div>
          <div><dt>Where</dt><dd>{done.zip} &middot; {done.home} &middot; system {done.age.toLowerCase()}</dd></div>
        </dl>
        {urgent ? (
          <p className="bk-warn">For the fastest dispatch on a no heat or no cooling call, also phone <a href={'tel:' + SITE.tel}>{SITE.phone}</a>. If you smell gas or a carbon monoxide alarm sounds, leave the house and call 911 first.</p>
        ) : null}
        <div className="bk-actions">
          <a href="/app" className="btn btn-cu">Follow your visit in the app</a>
          <Link href="/" className="btn btn-ghost-d">Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={'bk' + (compact ? ' bk-compact' : '')} ref={top} onKeyDown={onKey}>
      <ol className="bk-steps" aria-label="Booking progress">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'on' : i < step ? 'ok' : ''} aria-current={i === step ? 'step' : undefined}>
            <i>{i < step ? '✓' : i + 1}</i><span>{s}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="bk-body">
          <legend>What do you need help with?</legend>
          <div className="opts">
            {NEEDS.map((n) => (
              <button type="button" key={n.id} className={'opt' + (f.need === n.id ? ' on' : '')} aria-pressed={f.need === n.id} onClick={() => { set('need', n.id); }}>
                <b>{n.label}</b><span>{n.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="bk-body">
          <legend>How soon do you need us?</legend>
          <div className="opts">
            {URGENCY.map((u) => (
              <button type="button" key={u.id} className={'opt' + (f.urgency === u.id ? ' on' : '')} aria-pressed={f.urgency === u.id} onClick={() => set('urgency', u.id)}>
                <b>{u.label}</b><span>{u.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="bk-body">
          <legend>Tell us about your home</legend>
          <div className="bk-grid">
            <label className="fld">
              <span>Zip code</span>
              <input inputMode="numeric" autoComplete="postal-code" maxLength={5} value={f.zip} onChange={(e) => set('zip', e.target.value.replace(/\D/g, ''))} placeholder="80220" />
              {f.zip.length === 5 ? <em className={inArea(f.zip) ? 'good' : 'warn'}>{inArea(f.zip) ? 'In our service area' : 'Outside our usual area. We will confirm.'}</em> : null}
            </label>
            <div className="fld">
              <span id="bk-home">Home type</span>
              <div className="chips" role="radiogroup" aria-labelledby="bk-home">
                {HOMES.map((h) => <button type="button" role="radio" aria-checked={f.home === h} key={h} className={f.home === h ? 'on' : ''} onClick={() => set('home', h)}>{h}</button>)}
              </div>
            </div>
            <div className="fld fld-wide">
              <span id="bk-age">How old is the system?</span>
              <div className="chips" role="radiogroup" aria-labelledby="bk-age">
                {AGES.map((a) => <button type="button" role="radio" aria-checked={f.age === a} key={a} className={f.age === a ? 'on' : ''} onClick={() => set('age', a)}>{a}</button>)}
              </div>
            </div>
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="bk-body">
          <legend>Who should we text, and when?</legend>
          <div className="bk-grid">
            <label className="fld"><span>Your name</span><input autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} placeholder="Jordan Ellis" /></label>
            <label className="fld"><span>Mobile number</span><input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} placeholder="(303) 555-0100" /></label>
            <label className="fld fld-wide"><span>Email <i>optional</i></span><input type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} placeholder="you@example.com" /></label>
            <div className="fld fld-wide">
              <span id="bk-win">Time window{urg ? ' (' + urg.label.toLowerCase() + ')' : ''}</span>
              <div className="chips" role="radiogroup" aria-labelledby="bk-win">
                {wins.map((w) => <button type="button" role="radio" aria-checked={f.win === w} key={w} className={f.win === w ? 'on' : ''} onClick={() => set('win', w)}>{w}</button>)}
              </div>
            </div>
          </div>
        </fieldset>
      )}

      <p className="bk-err" role="alert">{err}</p>
      <div className="bk-nav">
        {step > 0 ? <button type="button" className="btn btn-ghost-d" onClick={back}>Back</button> : <span />}
        <button type="button" className="btn btn-cu" onClick={next}>{step === 3 ? 'Request this visit' : 'Continue'}</button>
      </div>
      <p className="bk-fine">No payment now. You get the price in writing before any work starts.</p>
    </div>
  );
}
