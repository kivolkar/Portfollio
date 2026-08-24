"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 glass-panel border-x-0 border-t-0">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tighter text-foreground">
          KRUNAL <span className="text-primary">.</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-8 text-sm font-medium text-muted">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a 
            href="/admin" 
            className="px-4 py-2 text-xs font-semibold rounded-md border border-primary/30 text-primary hover:bg-primary hover:text-background transition-all"
          >
            Admin Login
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-border absolute w-full top-16 left-0">
          <nav className="flex flex-col px-6 py-4 gap-4 text-sm font-medium text-muted">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-primary transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="/admin" 
              className="mt-2 text-center px-4 py-3 text-sm font-semibold rounded-md bg-primary/10 text-primary hover:bg-primary hover:text-background transition-all"
              onClick={() => setIsOpen(false)}
            >
              Admin Login
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
