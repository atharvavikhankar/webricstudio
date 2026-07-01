"use client";

import React from "react";
import { Button } from "@/components/Button";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export function Partner() {
  const { ref, isInView } = useInViewAnimation();

  return (
    <section className="w-full py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto py-48 rounded-[40px] shadow-[0_4px_30px_rgba(0,0,0,0.03)] bg-white flex flex-col items-center justify-center border border-slate-100">
        <div
          ref={ref}
          className={`flex flex-col items-center ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="font-mondwest text-[48px] md:text-[64px] lg:text-[80px] text-dark-secondary mb-12 text-center">
            Partner with us
          </h2>
          <Button variant="primary" href="/chat" className="px-7 py-3">
            Start chat with Webric
          </Button>
        </div>
      </div>
    </section>
  );
}
