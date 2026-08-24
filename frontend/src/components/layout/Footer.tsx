import { Code, Briefcase, Globe } from "lucide-react";
import { Profile } from "@/types";
import Link from "next/link";

export default function Footer({ profile: profileData }: { profile: Profile }) {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-border py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col text-center md:text-left">
          <span className="font-bold text-xl text-foreground">
            {profileData.name.toUpperCase()}
          </span>
          <span className="text-muted text-sm mt-1">
            {profileData.headline}
          </span>
        </div>
        
        <div className="flex items-center gap-4 text-muted">
          <a href="#" className="hover:text-primary transition-colors" aria-label="GitHub">
            <Code size={20} />
          </a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn">
            <Briefcase size={20} />
          </a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="Social">
            <Globe size={20} />
          </a>
        </div>
        
        <div className="text-sm text-muted text-center md:text-right">
          <Link href="/admin" className="cursor-default hover:text-primary transition-colors">&copy;</Link> {currentYear} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
