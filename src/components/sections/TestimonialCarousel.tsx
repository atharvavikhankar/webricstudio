"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    initials: "SC",
    color: "#e8d5c4",
    quote: "Honestly didn't expect this level of quality so fast. They just got it — no long briefs, no back and forth. The site went live in two weeks and our conversion rate jumped immediately."
  },
  {
    name: "Rohan Mehta",
    initials: "RM",
    color: "#c4d5e8",
    quote: "We'd worked with two agencies before. Webric is the first team that actually pushed back on bad ideas instead of just billing hours. That kind of honesty is rare and valuable."
  },
  {
    name: "Nina Torres",
    initials: "NT",
    color: "#d4e8c4",
    quote: "The handoff was flawless. Clean code, great docs, and they stayed available after launch to help our devs get up to speed. Felt like an extension of our own team."
  },
  {
    name: "James Okafor",
    initials: "JO",
    color: "#e8c4d5",
    quote: "I gave them a rough Figma file and a bunch of notes. What came back was 10× better than what I had in my head. Shipped, live, and our users actually noticed the difference."
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    color: "#e8e4c4",
    quote: "We were on a tight runway. Webric delivered a full MVP in 3 weeks without cutting corners on the UX. That's what set us apart in our seed pitch."
  }
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = testimonials.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(nextSlide, 3000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered]);

  return (
    <section className="w-full py-20 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header row */}
        <div 
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 md:max-w-4xl md:ml-auto"
        >
          <h2 className="text-[32px] md:text-[40px] text-dark-secondary tracking-tight mb-4 md:mb-0">
            What <span className="font-mondwest">builders</span> say
          </h2>
          <div className="flex items-center gap-2 text-dark-primary font-medium">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-black text-black" />
              ))}
            </div>
            <span>Clutch 5/5</span>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative w-full overflow-hidden pb-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex transition-transform duration-800 ease-[cubic-bezier(0.4,0,0.2,1)]"
               style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {testimonials.map((test, index) => (
              <div 
                key={index} 
                className="w-full flex-shrink-0 px-2 md:px-4"
                style={{
                  transition: "opacity 0.8s, transform 0.8s",
                  opacity: currentIndex === index ? 1 : 0.4,
                  transform: currentIndex === index ? "scale(1)" : "scale(0.95)"
                }}
              >
                <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 mx-auto max-w-[427.5px] md:max-w-[600px]">
                  <svg className="w-8 h-8 mb-6 text-slate-300" viewBox="0 0 32 32" fill="currentColor">
                    <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm16 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z"/>
                  </svg>
                  <p className="text-base text-dark-secondary leading-relaxed mb-8 min-h-[100px]">
                    {test.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-dark-primary shrink-0"
                      style={{ backgroundColor: test.color }}
                    >
                      {test.initials}
                    </div>
                    <h4 className="font-semibold text-sm text-dark-primary">{test.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all outline-none focus:outline-none focus-visible:outline-none focus:ring-0"
            >
              <ChevronLeft className="w-5 h-5 text-dark-primary" strokeWidth={1.5} />
            </button>
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.06)] flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all outline-none focus:outline-none focus-visible:outline-none focus:ring-0"
            >
              <ChevronRight className="w-5 h-5 text-dark-primary" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
