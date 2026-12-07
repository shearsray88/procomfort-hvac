import { useState } from 'react';

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div className={'faq-i' + (on ? ' on' : '')} key={it.q}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={'fq' + i} id={'fb' + i} onClick={() => setOpen(on ? -1 : i)}>
                <span>{it.q}</span>
                <i aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-a" id={'fq' + i} role="region" aria-labelledby={'fb' + i}>
              <div><p>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
