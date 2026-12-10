import { EXPERIENCE_SECTION } from '@/lib/content';
import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/ui/Counter';
import MagneticButton from '@/components/ui/MagneticButton';

export default function ExperienceSection() {
  const { internship, viceChair, riviera, counters } = EXPERIENCE_SECTION;

  return (
    <section id="leadership" className="wrap">
      <Reveal className="sh">
        <p className="eyebrow">
          <span className="dot" /> {EXPERIENCE_SECTION.eyebrow}
        </p>
        <h2>
          {EXPERIENCE_SECTION.headingLines[0]}
          <br />
          {EXPERIENCE_SECTION.headingLines[1]}
        </h2>
        <p className="sub">{EXPERIENCE_SECTION.sub}</p>
      </Reveal>

      <Reveal>
        <article className="exp glass" data-cursor={internship.cursorLabel}>
          <div className="exp-b">
            <div className="tags">
              {internship.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`chip${tag.highlight ? ' hl' : ''}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
            <h3>{internship.title}</h3>
            <p>{internship.description}</p>
            <ul className="wins">
              {internship.wins.map((win) => (
                <li key={win}>{win}</li>
              ))}
            </ul>
            <div className="tags">
              {internship.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
            <div className="links">
              {internship.links.map((link) => (
                <MagneticButton
                  key={link.label}
                  label={link.label}
                  hoverLabel={link.hoverLabel}
                  href={link.href}
                  arrow={link.arrow}
                  primary={link.primary}
                  external={link.external}
                  small
                />
              ))}
            </div>
          </div>
          <div className="doc" aria-hidden="true">
            <div className="doc-h">
              <b>{internship.docMock.title}</b>
              <span>{internship.docMock.status}</span>
            </div>
            <div className="doc-r hd">
              {internship.docMock.columns.map((col) => (
                <span key={col}>{col}</span>
              ))}
            </div>
            {internship.docMock.rows.map((width, idx) => (
              <div key={idx} className="doc-r">
                <div className="bar" style={{ width: `${width}%` }} />
                <div className="bar" />
                <div className="bar" />
              </div>
            ))}
            <div className="doc-sum">
              <div>
                <span>{internship.docMock.subtotal}</span>
                <div className="bar" />
              </div>
              <div>
                <span>{internship.docMock.tax}</span>
                <div className="bar" />
              </div>
              <div className="tot">
                <span>{internship.docMock.total}</span>
                <div className="bar" />
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      <Reveal className="bento">
        <div className="b big glass">
          <span className="wm" aria-hidden="true">
            {viceChair.watermark}
          </span>
          <div>
            <p className="cap">{viceChair.cap}</p>
            <h3 style={{ marginTop: 14 }}>{viceChair.title}</h3>
          </div>
          <p>{viceChair.description}</p>
          <div className="pillars">
            {viceChair.pillars.map((pillar) => (
              <div key={pillar.title}>
                <b>{pillar.title}</b>
                <span>{pillar.subtitle}</span>
              </div>
            ))}
          </div>
          <div className="tags">
            {viceChair.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="b wide glass">
          <div>
            <p className="cap">{riviera.cap}</p>
            <h3 style={{ marginTop: 12 }}>{riviera.title}</h3>
          </div>
          <p>{riviera.description}</p>
        </div>

        {counters.map((counter) => (
          <div
            key={counter.cap}
            className={`b ${counter.variant === 'accent' ? 'accent' : 'glass'}`}
          >
            <div className="n">
              <Counter to={counter.to} suffix={counter.suffix} />
            </div>
            <p className="cap">{counter.cap}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
