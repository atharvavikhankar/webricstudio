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

export function About() {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 px-6" id="about">
      <motion.div 
        className="max-w-[1100px] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Big Statement */}
          <motion.div variants={fadeUp} className="flex flex-col justify-center">
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-dark-primary/40 mb-5">
              About Webric
            </p>
            <h2 className="text-[2.5rem] md:text-[3.5rem] font-mondwest leading-[1.05] text-dark-primary tracking-tight mb-6">
              I build digital products without the usual agency friction.
            </h2>
            <p className="text-[15px] md:text-base text-dark-primary/60 leading-relaxed max-w-[420px]">
              No account managers playing telephone. No junior developers learning on your project. When you work with Webric, you communicate directly with the person writing the code.
            </p>
          </motion.div>

          {/* Right Column: Values */}
          <motion.div variants={stagger} className="flex flex-col gap-4">
            <motion.div variants={fadeUp} className="bg-white p-7 md:p-8 rounded-[20px] border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-500">
              <h3 className="font-semibold text-lg text-dark-primary mb-2">Direct communication</h3>
              <p className="text-[14px] md:text-[15px] text-dark-primary/60 leading-relaxed">
                Nothing gets lost in translation. We talk, we align, and the work gets done exactly as discussed.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="bg-white p-7 md:p-8 rounded-[20px] border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-500">
              <h3 className="font-semibold text-lg text-dark-primary mb-2">Clean architecture</h3>
              <p className="text-[14px] md:text-[15px] text-dark-primary/60 leading-relaxed">
                Products are built to scale. The code you receive is maintainable, well-documented, and ready for growth.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white p-7 md:p-8 rounded-[20px] border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-500">
              <h3 className="font-semibold text-lg text-dark-primary mb-2">Focused execution</h3>
              <p className="text-[14px] md:text-[15px] text-dark-primary/60 leading-relaxed">
                By keeping the process lean, work moves faster while maintaining a high level of quality from start to finish.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
