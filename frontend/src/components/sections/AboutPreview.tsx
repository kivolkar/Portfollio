"use client";

import { Profile } from "@/types";
import { motion } from "framer-motion";
import { fadeInUp, viewportSettings } from "@/lib/animations";

export default function AboutPreview({ profile: profileData }: { profile: Profile }) {
  return (
    <section id="about" className="py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16">
        
        <motion.div 
          className="flex-1"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Bridging the gap between design and robust engineering.
          </h3>
          <p className="text-lg text-muted leading-relaxed mb-6">
            My journey into software development started with a passion for creating things from scratch. 
            Over the years, I've honed my skills across the entire stack, allowing me to understand 
            how a pristine user interface connects seamlessly to a secure and efficient database.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <span className="text-primary font-bold">Current Focus:</span>
              <span className="text-muted">{(profileData.currentFocus || []).join(", ")}</span>
            </div>
            <div className="flex gap-2">
              <span className="text-primary font-bold">Goal:</span>
              <span className="text-muted">{profileData.futureGoals}</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="flex-1 relative"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
        >
          {/* Mock image placeholder using simple CSS */}
          <div className="w-full aspect-square md:aspect-auto md:h-full min-h-[300px] rounded-2xl glass-panel relative overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            <div className="text-4xl font-extrabold text-white/10 text-center uppercase tracking-tighter mix-blend-overlay">
              {profileData.name} <br />
              <span className="text-primary/20">PORTFOLIO</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
