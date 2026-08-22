"use client";

import { Experience } from "@/types";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

export default function ExperienceTimeline({ experience: experienceData }: { experience: Experience[] }) {
  return (
    <section id="experience" className="py-24 bg-surface/30 border-t border-border">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div 
          className="mb-16 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Career</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Professional Experience.
          </h3>
        </motion.div>

        <motion.div 
          className="relative border-l-2 border-surface-hover ml-3 md:ml-0 md:pl-0"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {experienceData.map((job, index) => (
            <motion.div 
              key={index} 
              className="mb-12 relative pl-8 md:pl-10"
              variants={fadeInUp}
            >
              <span className="absolute -left-[11px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h4 className="text-xl font-bold text-foreground">
                  {job.role}
                </h4>
                <div className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full w-fit">
                  {job.startDate} — {job.isCurrent ? "Present" : job.endDate}
                </div>
              </div>
              
              <div className="text-lg font-medium text-muted mb-4">
                {job.organization}
              </div>
              
              <p className="text-muted leading-relaxed mb-6">
                {job.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {(job.technologies || []).map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-background rounded-full text-xs font-semibold text-muted border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
