import React from "react";
import { Button } from "@/components/Button";

export function Footer() {
  return (
    <footer className="w-full transition-colors duration-300 flex flex-col h-[100svh]" style={{ backgroundColor: '#f3f3f3ff' }}>
      {/* Top divider */}
      <div className="max-w-[1200px] mx-auto px-6 w-full pt-8">
        <div className="h-px bg-slate-100" />
      </div>

      {/* Big CTA Block */}
      <div className="flex-1 max-w-[1200px] w-full mx-auto px-6 flex flex-col items-center justify-center gap-10">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs font-mono tracking-[0.2em] text-dark-primary/40 uppercase">Let&apos;s build together</p>
          <h2 className="font-mondwest text-[48px] md:text-[64px] lg:text-[80px] leading-[1] text-dark-primary tracking-tight text-center">
            Start your<br />next project.
          </h2>
        </div>

        {/* The Pill */}
        <div
          className="rounded-full pl-6 pr-2 py-2 flex items-center gap-6 shadow-[0_15px_45px_rgba(0,0,0,0.2)]"
          style={{ backgroundColor: '#ffffffff', borderColor: '#000000ff', borderWidth: '0.0px', borderStyle: 'solid' }}
        >
          <span className="font-mondwest text-2xl font-semibold text-dark-primary mt-1">W</span>
          <Button variant="primary" href="/chat" className="py-2.5 px-6 text-sm">
            Start a chat
          </Button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1200px] w-full mx-auto px-6 pb-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <nav className="flex items-center gap-6 text-sm text-dark-primary/50">
          <a href="#work" className="hover:text-dark-primary transition-colors">Work</a>
          <a href="#services" className="hover:text-dark-primary transition-colors">Services</a>
          <a href="#about" className="hover:text-dark-primary transition-colors">About</a>
        </nav>
        <span className="text-sm text-dark-primary/40">© 2025 Webric Studio · Remote, Global</span>
      </div>
    </footer>
  );
}
