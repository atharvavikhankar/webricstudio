"use client";

import React from "react";
import { Button } from "@/components/Button";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export function PricingSection() {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section className="w-full py-12 px-6 bg-white">
      <div 
        ref={ref} 
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:justify-end md:max-w-4xl mx-auto md:ml-auto md:mr-auto lg:mr-[10%]"
      >
        {/* Card 1 (Dark) */}
        <div 
          className={`bg-[#051A24] rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 flex flex-col justify-between shadow-[inset_0_2px_20px_rgba(255,255,255,0.05)] ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.1s" }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-light-primary mb-4">Monthly Partnership</h3>
            <p className="text-[#E0EBF0] text-sm md:text-base leading-relaxed mb-8">
              A dedicated creative design team.<br />
              You work directly with Webric.
            </p>
          </div>
          <div>
            <div className="mb-6">
              <span className="text-2xl text-light-primary font-semibold block">$5,000</span>
              <span className="text-[#E0EBF0] text-sm">Monthly</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="secondary" href="/chat">
                Start a chat
              </Button>
            </div>
          </div>
        </div>

        {/* Card 2 (Light) */}
        <div 
          className={`bg-white rounded-[40px] pl-10 pr-10 md:pr-24 pt-8 pb-10 flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.2s" }}
        >
          <div>
            <h3 className="text-[22px] font-medium text-dark-primary mb-4">Custom Project</h3>
            <p className="text-dark-primary/70 text-sm md:text-base leading-relaxed mb-8">
              Fixed scope, fixed timeline.<br />
              Same team, same standards.
            </p>
          </div>
          <div>
            <div className="mb-6">
              <span className="text-2xl text-dark-secondary font-semibold block">$5,000</span>
              <span className="text-dark-primary/70 text-sm">Minimum</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="tertiary" href="/chat">
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
