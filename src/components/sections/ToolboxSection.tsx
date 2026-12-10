import { TOOLBOX_SECTION } from '@/lib/content';
import Reveal from '@/components/ui/Reveal';

export default function ToolboxSection() {
  return (
    <section id="toolbox" className="wrap" style={{ paddingTop: 0 }}>
      <Reveal className="sh">
        <p className="eyebrow">
          <span className="dot" /> {TOOLBOX_SECTION.eyebrow}
        </p>
        <h2>{TOOLBOX_SECTION.heading}</h2>
        <p className="sub">{TOOLBOX_SECTION.sub}</p>
      </Reveal>
      <Reveal className="tbx">
        {TOOLBOX_SECTION.groups.map((group) => (
          <div key={group.caption} className="tb-c glass">
            <p className="cap">{group.caption}</p>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
