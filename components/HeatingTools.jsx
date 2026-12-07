import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import furnace from '@/public/images/install-system.webp';
import { SITE } from '@/lib/site';

const PARTS = [
  { id: 'vent', x: 30, y: 22, t: 'Exhaust vent', d: 'Carries combustion gases outside. A blocked or cracked vent is a carbon monoxide risk, so we check it on every visit, and after heavy snow you should clear the outdoor pipe ends.' },
  { id: 'burn', x: 39.5, y: 38, t: 'Heat exchanger and burners', d: 'Where flame meets air. A cracked heat exchanger is the most serious furnace failure, so we test combustion and look inside with a camera instead of guessing.' },
  { id: 'cu', x: 43, y: 52, t: 'Copper refrigerant lines', d: 'These connect the cooling coil that sits on top of many Colorado furnaces. One air handler, two jobs: heat in winter and cooling in summer.' },
  { id: 'brain', x: 50, y: 42, t: 'Control board', d: 'The brain. It times ignition, the blower and the safety limits, and it stores error codes that tell us what happened before we arrived.' },
  { id: 'fan', x: 35, y: 72, t: 'Blower and filter', d: 'Moves air through every room. Most no-heat calls that are really airflow problems start here with a clogged filter, which is why a monthly check matters.' },
];

export function Anatomy() {
  const [sel, setSel] = useState('burn');
  const p = PARTS.find((x) => x.id === sel);
  return (
    <div className="anat">
      <div className="anat-img">
        <Image src={furnace} alt="A modern high-efficiency furnace with copper refrigerant lines and a white vent pipe" sizes="(max-width: 900px) 100vw, 60vw" />
        {PARTS.map((q, i) => (
          <button key={q.id} type="button" className={'pin' + (q.id === sel ? ' on' : '')} style={{ left: q.x + '%', top: q.y + '%' }} aria-label={q.t} aria-pressed={q.id === sel} onClick={() => setSel(q.id)}>
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="anat-txt" aria-live="polite">
        <p className="eyebrow">Part {PARTS.indexOf(p) + 1} of {PARTS.length}</p>
        <h3>{p.t}</h3>
        <p>{p.d}</p>
        <ul className="anat-list">
          {PARTS.map((q, i) => (
            <li key={q.id}><button type="button" className={q.id === sel ? 'on' : ''} onClick={() => setSel(q.id)}><i>{i + 1}</i>{q.t}</button></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const QS = [
  { q: 'How old is the system?', o: [['Under 8 years', 0], ['8 to 12 years', 1], ['13 to 17 years', 3], ['18 years or more', 5]] },
  { q: 'What was the repair quote?', o: [['Under $500', 0], ['$500 to $1,500', 1], ['Over $1,500', 3], ['No quote yet', 1]] },
  { q: 'Your energy bills lately?', o: [['About the same', 0], ['Creeping up', 1], ['Clearly higher', 3]] },
  { q: 'How does the house feel?', o: [['Even and quiet', 0], ['Some rooms are off', 1], ['Noisy or turns on and off a lot', 2]] },
  { q: 'Repairs in the last two years?', o: [['None', 0], ['One', 1], ['Two or more', 3]] },
];

function verdict(s) {
  if (s <= 3) return { k: 'Repair it', c: 'good', t: 'A repair is the sensible call. Keep up with yearly service and it should keep running.' };
  if (s <= 7) return { k: 'Repair, and keep an eye on it', c: 'mid', t: 'Repair now, but start budgeting. Ask us for a replacement quote so you know the number before you need it.' };
  if (s <= 11) return { k: 'Plan to replace soon', c: 'warn', t: 'Money put into repairs is likely to be spent twice. A new system is worth pricing this season, ideally before a cold snap.' };
  return { k: 'Replace it', c: 'bad', t: 'Replacement is the better value. A new high-efficiency system will cost less to run and removes the risk of failing on the coldest night.' };
}

export function RepairQuiz() {
  const [a, setA] = useState(Array(QS.length).fill(-1));
  const answered = a.filter((x) => x >= 0).length;
  const score = a.reduce((s, v, i) => s + (v >= 0 ? QS[i].o[v][1] : 0), 0);
  const v = verdict(score);
  const pct = Math.min(1, score / 16);
  return (
    <div className="quiz">
      <div className="quiz-qs">
        {QS.map((q, i) => (
          <fieldset key={q.q}>
            <legend><i>{i + 1}</i>{q.q}</legend>
            <div className="chips" role="radiogroup" aria-label={q.q}>
              {q.o.map((o, j) => (
                <button type="button" role="radio" aria-checked={a[i] === j} key={o[0]} className={a[i] === j ? 'on' : ''} onClick={() => setA(a.map((x, k) => (k === i ? j : x)))}>{o[0]}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="quiz-out" aria-live="polite">
        <p className="eyebrow">{answered < QS.length ? answered + ' of ' + QS.length + ' answered' : 'Our read'}</p>
        <div className="meter" aria-hidden="true">
          <span style={{ width: (answered ? pct * 100 : 0) + '%' }} className={answered ? v.c : ''} />
          <b>Repair</b><b>Replace</b>
        </div>
        {answered ? (
          <>
            <h3 className={'verdict ' + v.c}>{v.k}</h3>
            <p>{v.t}</p>
            <Link className="btn btn-cu" href={'/book?need=' + (score >= 8 ? 'install' : 'heating')}>{score >= 8 ? 'Get a replacement quote' : 'Book a repair visit'}</Link>
          </>
        ) : (
          <p className="quiz-hint">Answer a few quick questions and we will point you to repair or replace. It takes under a minute.</p>
        )}
      </div>
    </div>
  );
}

const STEPS = [
  { t: 'Check the thermostat', d: 'Set it to Heat, about 5 degrees above the room temperature. If the screen is blank or dim, replace the batteries.' },
  { t: 'Check the furnace switch and breaker', d: 'The furnace has its own light-switch style power switch near the unit. Make sure it is on, and that the breaker has not tripped.' },
  { t: 'Check the filter', d: 'A filter packed with dust can shut the furnace down for safety. Swap it if it looks gray or you cannot remember the last time.' },
  { t: 'Check outside pipes and vents', d: 'Snow and ice can block the white exhaust and intake pipes on the outside wall. Clear them gently by hand.' },
];

export function Checklist() {
  const [c, setC] = useState([false, false, false, false]);
  const n = c.filter(Boolean).length;
  return (
    <div className="chk">
      <p className="chk-warn"><b>Smell gas or hear a carbon monoxide alarm?</b> Leave the house now and call 911 before anything else.</p>
      <ol>
        {STEPS.map((s, i) => (
          <li key={s.t}>
            <label>
              <input type="checkbox" checked={c[i]} onChange={() => setC(c.map((x, k) => (k === i ? !x : x)))} />
              <span className="box" aria-hidden="true" />
              <span><b>{s.t}</b><em>{s.d}</em></span>
            </label>
          </li>
        ))}
      </ol>
      <div className="chk-out" aria-live="polite">
        <span className="chk-bar" aria-hidden="true"><i style={{ width: (n / 4) * 100 + '%' }} /></span>
        {n < 4 ? <p>{n} of 4 done. Most simple fixes show up in the first three steps.</p> : <p><b>Still cold after all four?</b> Time to send a technician.</p>}
        <div className="chk-act">
          <a className="btn btn-cu" href={'tel:' + SITE.tel}>Call {SITE.phone}</a>
          <Link className="btn btn-ghost-d" href="/book?need=heating">Book online</Link>
        </div>
      </div>
    </div>
  );
}
