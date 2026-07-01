import React from "react";

export function About() {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 px-6" id="about">
      <div className="max-w-[720px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-3">
            About
          </p>
          <h2 className="text-[2.5rem] md:text-[3rem] font-mondwest leading-tight text-dark-primary tracking-tight">
            Built with purpose
          </h2>
        </div>
        
        <div className="flex flex-col gap-6 text-[15px] md:text-[17px] text-dark-primary/70 leading-relaxed bg-white p-8 md:p-12 rounded-[24px] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          <p>
            Webric is focused on building high-quality digital products without the usual friction. The goal is simple: deliver clean code, scalable architecture, and thoughtful design.
          </p>
          <p>
            Every project is handled directly. There are no account managers playing telephone. You communicate directly with the person actually building your product.
          </p>
          <p>
            By keeping the process lean and focused, work moves faster and maintains a high level of quality. Your project gets full attention from start to finish.
          </p>
        </div>
      </div>
    </section>
  );
}
