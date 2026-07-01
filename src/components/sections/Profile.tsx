import React from "react";

export function Profile() {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 px-6 border-y border-slate-100" id="about">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          
          {/* Image Column */}
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80" 
                alt="Webric Studio workspace"
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-100">
              <span className="font-mondwest text-3xl text-dark-primary">W</span>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1"></div>

          {/* Text Column */}
          <div className="md:col-span-6 pt-4 md:pt-0">
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-5">
              Who we are
            </p>
            <h2 className="text-[2.5rem] md:text-[3.25rem] font-mondwest leading-[1.05] text-dark-primary tracking-tight mb-8">
              A deliberately small studio.
            </h2>
            
            <div className="flex flex-col gap-6 text-[15px] md:text-base text-dark-primary/60 leading-relaxed">
              <p>
                We founded Webric to do one thing really well: build high-quality digital products without the typical agency friction.
              </p>
              <p>
                We don't have account managers. We don't bait-and-switch with junior developers. When you work with us, you're working directly with the senior designers and engineers actually building your product.
              </p>
              <p>
                By keeping our team small and our process tight, we move faster and maintain a level of quality that larger agencies struggle to match. We only take on a few clients at a time, ensuring every project gets our full attention.
              </p>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-200 flex gap-12">
              <div>
                <p className="font-mondwest text-3xl md:text-4xl text-dark-primary mb-1">10+</p>
                <p className="text-[10px] font-mono text-dark-primary/40 uppercase tracking-widest">Years Exp.</p>
              </div>
              <div>
                <p className="font-mondwest text-3xl md:text-4xl text-dark-primary mb-1">100%</p>
                <p className="text-[10px] font-mono text-dark-primary/40 uppercase tracking-widest">In-house</p>
              </div>
              <div>
                <p className="font-mondwest text-3xl md:text-4xl text-dark-primary mb-1">50+</p>
                <p className="text-[10px] font-mono text-dark-primary/40 uppercase tracking-widest">Projects</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
