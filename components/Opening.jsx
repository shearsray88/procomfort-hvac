import { useEffect, useRef, useState } from 'react';
import { Mark } from './Logo';

const R = 96, CX = 120, CY = 120, A0 = -135, A1 = 135;
const pt = (a, r = R) => {
  const t = (a * Math.PI) / 180;
  return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
};
const arcD = (a0, a1) => {
  const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const FROM = 34, TO = 72, SWEEP_MS = 2100, TOTAL_MS = 2900;

export default function Opening() {
  const [done, setDone] = useState(false);
  const root = useRef(null);
  const arc = useRef(null);
  const needle = useRef(null);
  const num = useRef(null);
  const cap = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('pc-opening')) { setDone(true); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      html.classList.remove('pc-opening'); setDone(true); return;
    }
    let raf = 0, t0 = 0, ended = false;
    const el = root.current;
    const diag = Math.hypot(window.innerWidth, window.innerHeight);

    const finish = () => {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(raf);
      try { sessionStorage.setItem('pc-open', '1'); } catch (e) {}
      html.classList.remove('pc-opening');
      setDone(true);
    };

    const frame = (now) => {
      if (!t0) t0 = now;
      const ms = now - t0;
      const sweep = ease(clamp((ms - 250) / SWEEP_MS));
      const a = A0 + (A1 - A0) * ((FROM - 30 + (TO - FROM) * sweep) / 55);
      if (arc.current) arc.current.setAttribute('d', arcD(A0 + (A1 - A0) * ((FROM - 30) / 55), a));
      if (needle.current) needle.current.setAttribute('transform', `rotate(${a.toFixed(2)} ${CX} ${CY})`);
      if (num.current) num.current.textContent = Math.round(FROM + (TO - FROM) * sweep) + '°';
      if (cap.current) cap.current.textContent = sweep > 0.985 ? 'Comfortable' : 'Warming up';
      const melt = ease(clamp((ms - 700) / 1900));
      el.style.setProperty('--mr', (melt * diag * 0.78).toFixed(1) + 'px');
      const fade = clamp((ms - 2500) / (TOTAL_MS - 2500));
      el.style.setProperty('--of', (1 - fade).toFixed(3));
      if (ms >= TOTAL_MS) return finish();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const safety = setTimeout(finish, 3500);
    const skip = (e) => { if (e.type === 'keydown' && !['Escape', 'Enter', ' '].includes(e.key)) return; finish(); };
    el.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(safety);
      el.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
    };
  }, []);

  if (done) return null;

  const startA = A0 + (A1 - A0) * ((FROM - 30) / 55);
  const ticks = [];
  for (let v = 30; v <= 85; v += 1) {
    const a = A0 + (A1 - A0) * ((v - 30) / 55);
    const major = v % 5 === 0;
    const [x0, y0] = pt(a, R + 9), [x1, y1] = pt(a, R + (major ? 20 : 14));
    ticks.push(<line key={v} x1={x0} y1={y0} x2={x1} y2={y1} className={major ? 'op-tk op-tkm' : 'op-tk'} />);
  }

  return (
    <div className="op" ref={root} aria-hidden="true">
      <div className="op-frost" />
      <div className="op-dial">
        <svg viewBox="0 0 240 240" width="240" height="240">
          <defs>
            <linearGradient id="opg" x1="20" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#7fb6cc" />
              <stop offset="1" stopColor="#c9794a" />
            </linearGradient>
          </defs>
          <circle cx={CX} cy={CY} r="112" className="op-face" />
          {ticks}
          <path d={arcD(A0, A1)} className="op-track" />
          <path ref={arc} d={arcD(startA, startA)} className="op-arc" stroke="url(#opg)" />
          <g ref={needle} transform={`rotate(${startA} ${CX} ${CY})`}>
            <line x1={CX} y1={CY - 56} x2={CX} y2={CY - R + 6} className="op-needle" />
            <circle cx={CX} cy={CY - R} r="7" className="op-knob" />
          </g>
        </svg>
        <div className="op-read">
          <span ref={num} className="op-num">{FROM}&deg;</span>
          <span ref={cap} className="op-cap">Warming up</span>
        </div>
        <div className="op-brand"><Mark size={26} /><span>ProComfort HVAC</span></div>
      </div>
    </div>
  );
}
