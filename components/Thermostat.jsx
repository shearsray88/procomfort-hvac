import { useRef, useState, useCallback } from 'react';

const MIN = 0, MAX = 100, A0 = -135, A1 = 135, CX = 130, CY = 130, R = 104;
const v2a = (v) => A0 + (A1 - A0) * ((v - MIN) / (MAX - MIN));
const pt = (a, r = R) => {
  const t = (a * Math.PI) / 180;
  return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
};
const arcD = (a0, a1, r = R) => {
  const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};

export default function Thermostat({ value, onChange }) {
  const svg = useRef(null);
  const [drag, setDrag] = useState(false);

  const setFromEvent = useCallback((e) => {
    const r = svg.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let a = (Math.atan2(dx, -dy) * 180) / Math.PI; // 0 = top, clockwise
    if (a > A1 || a < A0) a = value > 50 ? A1 : A0; // bottom gap: stay on the nearer end
    onChange(Math.round(MIN + ((a - A0) / (A1 - A0)) * (MAX - MIN)));
  }, [onChange, value]);

  const a = v2a(value);
  const [kx, ky] = pt(a);
  const ticks = [];
  for (let v = 0; v <= 100; v += 5) {
    const ta = v2a(v), major = v % 20 === 0;
    const [x0, y0] = pt(ta, R + 12), [x1, y1] = pt(ta, R + (major ? 22 : 17));
    ticks.push(<line key={v} x1={x0} y1={y0} x2={x1} y2={y1} className={'th-tk' + (major ? ' th-tkm' : '') + (v <= value ? ' on' : '')} />);
  }
  const labels = [0, 20, 40, 60, 80, 100].map((v) => {
    const [x, y] = pt(v2a(v), R + 36);
    return <text key={v} x={x} y={y + 4} textAnchor="middle" className="th-lb">{v}</text>;
  });

  const key = (e) => {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); onChange(Math.min(MAX, value + step)); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); onChange(Math.max(MIN, value - step)); }
    else if (e.key === 'PageUp') { e.preventDefault(); onChange(Math.min(MAX, value + 10)); }
    else if (e.key === 'PageDown') { e.preventDefault(); onChange(Math.max(MIN, value - 10)); }
    else if (e.key === 'Home') { e.preventDefault(); onChange(MIN); }
    else if (e.key === 'End') { e.preventDefault(); onChange(MAX); }
  };

  return (
    <div className={'th' + (drag ? ' is-drag' : '')}>
      <svg
        ref={svg}
        className="th-svg"
        viewBox="0 0 260 260"
        role="slider"
        tabIndex={0}
        aria-label="Outside temperature in Denver"
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={value}
        aria-valuetext={value + ' degrees Fahrenheit'}
        onKeyDown={key}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); setFromEvent(e); }}
        onPointerMove={(e) => { if (drag) setFromEvent(e); }}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
      >
        <defs>
          <linearGradient id="thg" x1="26" y1="0" x2="234" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8cc3d8" />
            <stop offset="0.5" stopColor="#dfe9e4" />
            <stop offset="1" stopColor="#d98a58" />
          </linearGradient>
        </defs>
        <circle cx={CX} cy={CY} r={R + 8} className="th-face" />
        {ticks}
        {labels}
        <path d={arcD(A0, A1)} className="th-track" />
        <path d={arcD(A0, a)} className="th-arc" stroke="url(#thg)" />
        <circle cx={kx} cy={ky} r="13" className="th-knob" />
        <circle cx={kx} cy={ky} r="4" className="th-knob-dot" />
      </svg>
      <div className="th-read" aria-hidden="true">
        <span className="th-tag">Outside in Denver</span>
        <span className="th-val">{value}<i>&deg;F</i></span>
        <span className="th-in">Inside stays 72&deg;</span>
      </div>
      <div className="th-step">
        <button type="button" aria-label="Colder outside" onClick={() => onChange(Math.max(MIN, value - 5))}>&minus;</button>
        <button type="button" aria-label="Warmer outside" onClick={() => onChange(Math.min(MAX, value + 5))}>+</button>
      </div>
    </div>
  );
}
