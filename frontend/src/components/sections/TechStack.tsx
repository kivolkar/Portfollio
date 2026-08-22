"use client";

import { Skill } from "@/types";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportSettings } from "@/lib/animations";

export default function TechStack({ skills: skillsData }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skillsData.map((s) => s.category)));

  return (
    <section id="skills" className="py-24 bg-surface/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Tech Stack</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Technologies I work with.
          </h3>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {categories.map((category) => {
            const categorySkills = skillsData.filter((s) => s.category === category);
            
            return (
              <motion.div variants={fadeInUp} key={category} className="flex flex-col gap-6">
                <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                  {category}
                </h4>
                <div className="flex flex-col gap-4">
                  {categorySkills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted font-medium">{skill.name}</span>
                        <span className="text-primary/80">{skill.proficiency}%</span>
                      </div>
                      <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-primary rounded-full origin-left"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={viewportSettings}
                          transition={{ duration: 1, ease: "easeOut" }}
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
