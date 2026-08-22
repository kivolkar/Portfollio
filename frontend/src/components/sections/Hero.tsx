"use client";

import { Profile } from "@/types";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero({ profile: profileData }: { profile: Profile }) {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center max-w-7xl mx-auto px-6 pt-20">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-start max-w-3xl"
      >
        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for new opportunities
        </motion.div>
        
        <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          Hi, I'm {profileData.name.split(' ')[0]}. <br />
          <span className="text-gradient leading-tight">
            I build scalable full-stack applications.
          </span>
        </motion.h1>
        
        <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted mb-10 max-w-2xl leading-relaxed">
          {profileData.bio}
        </motion.p>
        
        <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 rounded-md bg-foreground text-background font-semibold hover:bg-zinc-200 transition-colors smooth-shadow"
          >
            View Projects <ArrowRight size={18} />
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-6 py-3 rounded-md glass-panel text-foreground font-medium hover:bg-surface-hover transition-colors"
          >
            <Download size={18} /> Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
