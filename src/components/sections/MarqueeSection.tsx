import { MARQUEE } from '@/lib/content';

export default function MarqueeSection() {
  const row1 = [...MARQUEE.row1, ...MARQUEE.row1];
  const row2 = [...MARQUEE.row2, ...MARQUEE.row2];

  return (
    <section className="mq-sec" aria-label={MARQUEE.ariaLabel}>
      <div className="mq">
        <div className="mq-row">
          {row1.map((item, i) => (
            <span key={`r1-${i}`}>{item}</span>
          ))}
        </div>
        <div className="mq-row rev small">
          {row2.map((item, i) => (
            <span key={`r2-${i}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
