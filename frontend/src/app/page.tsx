import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import AboutPreview from "@/components/sections/AboutPreview";
import TechStack from "@/components/sections/TechStack";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/layout/Footer";
import { Profile, Project, Skill, Experience } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const revalidate = 60; // ISR revalidation

async function getPortfolioData() {
  const [profileRes, projectsRes, skillsRes, experienceRes] = await Promise.all([
    fetch(`${API_URL}/profile`),
    fetch(`${API_URL}/projects?featured=true`),
    fetch(`${API_URL}/skills`),
    fetch(`${API_URL}/experience`),
  ]);

  if (!profileRes.ok || !projectsRes.ok || !skillsRes.ok || !experienceRes.ok) {
    throw new Error('Failed to fetch portfolio data');
  }

  const profile: Profile = await profileRes.json();
  const projects: Project[] = await projectsRes.json();
  const skills: Skill[] = await skillsRes.json();
  const experience: Experience[] = await experienceRes.json();

  return { profile, projects, skills, experience };
}

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-orange-500/30">
      <Navbar />
      
      <div className="relative">
        {/* Background ambient light */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-orange-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-24 space-y-32">
          <Hero profile={data.profile} />
          
          <div className="space-y-48">
            <AboutPreview profile={data.profile} />
            <TechStack skills={data.skills} />
            <FeaturedProjects projects={data.projects} />
            <ExperienceTimeline experience={data.experience} />
          </div>

          <div className="pt-32">
            <ContactCTA />
          </div>
        </div>
      </div>

      <Footer profile={data.profile} />
    </main>
  );
}
