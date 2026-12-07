import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { etaFor } from './site';

// Adds .in to [data-rv] elements as they scroll into view.
export function useReveal() {
  const router = useRouter();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-rv]:not(.in)'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((list) => {
      list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [router.asPath]);
}

// Typical arrival window for "now" in Denver. Starts neutral so server and client markup match.
export function useEta() {
  const [eta, setEta] = useState({ lo: 45, hi: 90, label: 'Crews today' });
  useEffect(() => {
    setEta(etaFor());
    const id = setInterval(() => setEta(etaFor()), 60000);
    return () => clearInterval(id);
  }, []);
  return eta;
}

export const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
export const roundTo = (n, step) => Math.round(n / step) * step;
