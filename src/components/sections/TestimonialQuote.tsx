"use client";

import React, { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export function TestimonialQuote() {
  const { ref, isInView } = useInViewAnimation();
  const parallaxRef = useRef<HTMLImageElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const rect = parallaxRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the image is from the center of the viewport
      if (rect.top < viewportHeight && rect.bottom > 0) {
        const distance = rect.top - viewportHeight / 2;
        // Max offset of 200px
        const currentOffset = Math.max(-100, Math.min(100, distance * 0.1));
        setOffset(currentOffset);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="py-12 px-6 max-w-2xl mx-auto flex flex-col items-center text-center bg-white">
      <div ref={ref} className="flex flex-col items-center w-full">
        <Quote 
          className={`w-6 h-6 text-slate-900 mb-6 ${isInView ? "animate-fade-in-up" : "opacity-0"}`} 
          style={{ animationDelay: "0.1s" }} 
        />
        
        <h3 
          className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-dark-secondary tracking-tight mb-8 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.2s" }}
        >
          'We partnered with <span className="font-mondwest">Webric</span> to build the digital experience we always wanted.'
        </h3>
        
        <p 
          className={`italic text-sm text-muted-foreground mb-8 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.3s" }}
        >
          Partner Feedback
        </p>
        
        <div 
          className={`flex items-center justify-center gap-8 mb-16 font-medium text-slate-900 text-[24px] ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.4s" }}
        >
          <span style={{ width: '80px' }}>Apple</span>
          <span style={{ width: '83px' }}>IDEO</span>
          <span style={{ width: '110px' }}>Polygon</span>
        </div>
        
        <div 
          className={`w-full max-w-xs overflow-hidden rounded-2xl shadow-lg relative h-[400px] ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.5s" }}
        >
          <img
            ref={parallaxRef}
            src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85"
            alt="Chris Halaska"
            className="absolute top-[-100px] left-0 w-full h-[600px] object-cover transition-transform duration-75 ease-linear"
            style={{ transform: `translateY(${offset}px)` }}
          />
        </div>
      </div>
    </section>
  );
}
