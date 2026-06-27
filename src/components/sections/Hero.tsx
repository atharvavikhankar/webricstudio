"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[#FAFAFA] pt-[170px] pb-[120px]"
    >
      <Container>
        <div className="relative flex flex-col items-center text-center max-w-3xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <span className="text-[10px] tracking-[0.2em] font-semibold text-[#F28482] uppercase mb-4 block">
              WEB DEVELOPMENT
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="text-[44px] sm:text-[56px] lg:text-[64px] font-bold text-[#0f172a] leading-[1.05] mb-5 tracking-tight"
          >
            Your digital vision, <br />
            built with <span className="gradient-text">precision.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed mb-8 max-w-[540px] font-medium mx-auto"
          >
            Not another standard agency. A deterministic approach that optimizes every line for performance — so your users stay, and your business grows.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-10"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0a0a0a] text-white text-[14px] font-medium shadow-xl shadow-black/10"
            >
              Start a Project →
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-slate-200 bg-white text-[#0f172a] text-[14px] font-medium hover:bg-slate-50 transition-colors"
            >
              View My Work ↓
            </motion.a>
          </motion.div>

        </div>


      </Container>
    </section>
  );
}
