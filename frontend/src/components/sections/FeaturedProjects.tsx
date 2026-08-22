"use client";

import { Project } from "@/types";
import { ExternalLink, Code } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

export default function FeaturedProjects({ projects: projectsData }: { projects: Project[] }) {
  const featured = projectsData.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured Projects.
          </h3>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {featured.map((project) => (
            <motion.div 
              variants={fadeInUp}
              key={project.slug} 
            >
              <div
                className="flex flex-col rounded-2xl h-full glass-panel overflow-hidden group smooth-shadow transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="w-full h-64 bg-surface-hover relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-hover group-hover:scale-105 transition-transform duration-500"></div>
                  <div className="z-10 text-muted font-bold tracking-widest uppercase opacity-20">
                    {project.slug}
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-1">
                  <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted leading-relaxed mb-6 flex-1">
                    {project.shortDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {(project.technologies || []).slice(0, 4).map((tech) => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 bg-surface rounded-full text-xs font-medium text-muted border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <a 
                      href={project.liveUrl} 
                      className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                    <a 
                      href={project.githubUrl} 
                      className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-foreground transition-colors"
                    >
                      <Code size={16} /> Repository
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
