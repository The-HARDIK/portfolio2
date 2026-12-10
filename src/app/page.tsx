import HeroSection from '@/components/sections/HeroSection';
import MarqueeSection from '@/components/sections/MarqueeSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ToolboxSection from '@/components/sections/ToolboxSection';
import JourneySection from '@/components/sections/JourneySection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MarqueeSection />
      <ProjectsSection />
      <ToolboxSection />
      <JourneySection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
