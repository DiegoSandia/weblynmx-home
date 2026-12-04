import { SHOWCASE } from '../lib/showcase';

export default function WorkStrip({ title }: { title: string }) {
  return (
    <section className="work-strip" aria-label={title}>
      <p className="eyebrow work-strip-title">{title}</p>
      <div className="work-strip-viewport" aria-hidden="true">
        <div className="work-strip-track">
          {[...SHOWCASE, ...SHOWCASE].map((item, i) => (
            <figure className="hs-card" key={i}>
              <img src={`/Proyectos/thumbs/${item.src}.webp`} alt="" width={720} height={405} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
