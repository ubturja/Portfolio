import { AboutSection } from '@/components/AboutSection';
import { BackgroundSection } from '@/components/BackgroundSection';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { HeroSidebar } from '@/components/HeroSidebar';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { UniqueLabSection } from '@/components/UniqueLabSection';
import { VideoResumeSection } from '@/components/VideoResumeSection';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-12 sm:px-6 sm:pt-28 lg:pt-32">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
        {/* Sticky Left Hero Sidebar */}
        <aside className="w-full lg:w-72 lg:shrink-0">
          <div className="lg:sticky lg:top-24">
            <HeroSidebar />
          </div>
        </aside>

        {/* Main Right Editorial Flow */}
        <div className="min-w-0 flex-1 space-y-16 sm:space-y-20">
          <AboutSection />
          <SkillsSection />
          <BackgroundSection />
          <ProjectsSection />
          <VideoResumeSection />
          <UniqueLabSection />
          <BlogSection />
          <ContactSection />
        </div>
      </div>
    </div>
  );
}
