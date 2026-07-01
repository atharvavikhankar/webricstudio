"use client";

import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const steps = [
  {
    number: "01",
    statement:
      "You share what you need. We go through it carefully and make sure we fully understand the goal before anything starts.",
  },
  {
    number: "02",
    statement:
      "We define exactly what gets built, how it looks, and when it ships. Agreed upfront — no surprises later.",
  },
  {
    number: "03",
    statement:
      "Design comes first. You review every screen, share feedback, and approve before a single line of code is written.",
  },
  {
    number: "04",
    statement:
      "We build the product cleanly and test it end to end. You stay updated as the project takes shape.",
  },
  {
    number: "05",
    statement:
      "Your project goes live. Everything is handed over neatly — files, assets, and access. Yours to keep.",
  },
];

export function Process() {
  return (
    <section className="w-full bg-white py-24 px-6" id="process">
      <motion.div 
        className="max-w-[1100px] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="text-center mb-20">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-3">
            Process
          </p>
          <h2 className="text-[2.5rem] md:text-[3rem] font-mondwest leading-tight text-dark-primary tracking-tight mb-4">
            How it goes
          </h2>
          <p className="text-base text-dark-primary/50 max-w-[360px] mx-auto leading-relaxed">
            Five steps. Nothing hidden. You&apos;re involved the whole way.
          </p>
        </motion.div>

        {/* ── Desktop: horizontal timeline ── */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <div className="absolute top-[22px] left-[calc(100%/10)] right-[calc(100%/10)] h-px bg-slate-200 z-0" />

          <motion.div variants={stagger} className="grid grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <motion.div
                variants={fadeUp}
                key={i}
                className="flex flex-col items-center text-center group"
              >
                {/* Dot */}
                <div className="relative z-10 w-11 h-11 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center mb-7 shrink-0">
                  <span className="text-[11px] font-mono font-semibold text-dark-primary/40 tracking-wider">
                    {step.number}
                  </span>
                </div>

                {/* Statement */}
                <p className="text-[13px] text-dark-primary/60 leading-relaxed px-1">
                  {step.statement}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Mobile: vertical timeline ── */}
        <div className="md:hidden relative">
          <div className="absolute left-[21px] top-0 bottom-0 w-px bg-slate-200" />
          <motion.div variants={stagger} className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <motion.div
                variants={fadeUp}
                key={i}
                className="flex gap-6 pb-8"
              >
                <div className="relative z-10 w-11 h-11 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-mono font-semibold text-dark-primary/40 tracking-wider">
                    {step.number}
                  </span>
                </div>
                <p className="text-[14px] text-dark-primary/60 leading-relaxed pt-2.5">
                  {step.statement}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Footer strip */}
        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-dark-primary/45">
            Average time to launch:{" "}
            <span className="font-semibold text-dark-primary">2–3 weeks</span>
          </p>
          <a
            href="/chat"
            className="group text-sm font-semibold text-dark-primary flex items-center gap-2"
          >
            Start a chat
            <span className="group-hover:translate-x-1 transition-transform inline-block">
              →
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
