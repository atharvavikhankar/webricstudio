"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA] min-h-[100svh] flex items-center justify-center pt-24 pb-12" id="home">
      <Container>
        <motion.div 
          className="relative flex flex-col items-center text-center max-w-3xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
        >
          {/* Top Branding */}
          <motion.h2 
            variants={fadeUp}
            className="text-[2.5rem] md:text-[3.5rem] font-mondwest text-dark-primary mb-2"
          >
            Webric
          </motion.h2>
          
          <motion.p 
            variants={fadeUp}
            className="text-[10px] tracking-[0.2em] font-mono text-dark-primary/60 uppercase mb-6"
          >
            The creative studio of Webric
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-[2rem] sm:text-[2.5rem] lg:text-[2.8rem] text-[#0f172a] leading-[1.15] mb-6 tracking-tight font-medium max-w-[680px] mx-auto"
          >
            Thoughtfully crafted digital experiences for modern brands.
          </motion.h1>

          {/* Subtitle / Description */}
          <motion.p
            variants={fadeUp}
            className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed max-w-[560px] mx-auto mb-6"
          >
            From startup landing pages to full-stack web apps, Webric Studio builds clean, high-performing products designed to stand out and scale confidently.
          </motion.p>

          {/* Trust Line */}
          <motion.p 
            variants={fadeUp} 
            className="text-[12px] font-medium text-[#0f172a] mb-8"
          >
            Focused on design, performance, and usability.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-4"
          >
            <Button variant="primary" href="/chat">
              Start a chat
            </Button>
            <Button variant="secondary" href="#work">
              View projects
            </Button>
          </motion.div>

        </motion.div>
      </Container>
    </section>
  );
}
