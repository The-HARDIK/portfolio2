import { PROJECTS_SECTION } from '@/lib/content';
import Reveal from '@/components/ui/Reveal';
import ProjectCard, { GitHubMoreCard } from '@/components/ui/ProjectCard';

export default function ProjectsSection() {
  return (
    <section id="work" className="wrap">
      <Reveal className="sh">
        <p className="eyebrow">
          <span className="dot" /> {PROJECTS_SECTION.eyebrow}
        </p>
        <h2>{PROJECTS_SECTION.heading}</h2>
        <p className="sub">{PROJECTS_SECTION.sub}</p>
      </Reveal>
      <div className="grid">
        {PROJECTS_SECTION.items.map((project) => (
          <Reveal
            key={project.id}
            style={project.wide ? { gridColumn: '1 / -1' } : undefined}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
        <Reveal>
          <GitHubMoreCard />
        </Reveal>
      </div>
    </section>
  );
}
