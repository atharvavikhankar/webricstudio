"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/Button";

export function BottomNav() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show bottom nav after scrolling past hero section (approx 400px)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
    >
      <div
        className="rounded-full pl-6 pr-2 py-2 flex items-center gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)]"
        style={{ backgroundColor: '#060100ff', borderColor: '#0a100d', borderWidth: '2px', borderStyle: 'solid' }}
      >
        <span className="font-mondwest text-2xl font-semibold text-dark-primary">W</span>
        <Button variant="primary" href="/chat" className="py-2.5 px-6 text-sm">
          Start a chat
        </Button>
      </div>
    </div>
  );
}
