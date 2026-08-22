"use client";

import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, viewportSettings } from "@/lib/animations";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-32 border-t border-border overflow-hidden">
      <motion.div 
        className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
      >
        <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4">What's Next?</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Let's Work Together.
        </h3>
        <p className="text-lg text-muted max-w-2xl leading-relaxed mb-10">
          I am always open to discussing new projects, creative ideas or opportunities to be part of your visions. 
          Feel free to reach out using the form below.
        </p>

        <form className="w-full max-w-xl flex flex-col gap-4 text-left">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                className="w-full px-4 py-3 rounded-md bg-surface border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            
            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                className="w-full px-4 py-3 rounded-md bg-surface border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
            <textarea 
              id="message" 
              rows={5} 
              placeholder="Hi Krunal, I'd like to talk about..." 
              className="w-full px-4 py-3 rounded-md bg-surface border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y"
            ></textarea>
          </div>
          
          <button 
            type="button" 
            className="mt-4 flex items-center justify-center gap-2 w-full md:w-auto md:self-end px-8 py-4 bg-primary text-white font-bold rounded-md hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
          >
            Send Message <Send size={18} />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
