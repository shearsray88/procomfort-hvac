import Image from 'next/image';

export default function PageHero({ img, alt, eyebrow, title, lead, side = 'l', children, aside }) {
  return (
    <section className={'phero ' + side}>
      <Image src={img} alt={alt} fill priority sizes="100vw" className="phero-img" />
      <span className={'phero-shade ' + side} />
      <div className="wrap phero-in">
        <div className="phero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="phero-p">{lead}</p>
          <div className="hero-cta">{children}</div>
        </div>
        {aside ? <div className="phero-aside">{aside}</div> : null}
      </div>
    </section>
  );
}
