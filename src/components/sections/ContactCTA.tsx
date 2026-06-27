"use client";

import { useState } from "react";
import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { motion } from "framer-motion";

export function ContactCTA() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <Container>
        <FadeIn>
          <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col lg:flex-row relative">
            
            {/* Left: Contact Info */}
            <div className="w-full lg:w-[45%] bg-white p-10 md:p-14 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 relative overflow-hidden">
              {/* Subtle mesh background */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                  backgroundSize: "24px 24px"
                }}
              />
              
              <div className="relative z-10">
                <span className="section-badge bg-white shadow-sm">Contact</span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mt-2 mb-5 leading-[1.1]">
                  Let&apos;s build your next big idea.
                </h2>
                <p className="text-lg text-slate-500 leading-relaxed max-w-md">
                  Have a project in mind? Fill out the form or reach out directly. I usually respond within 24 hours.
                </p>
              </div>

              <div className="mt-12 flex flex-col gap-8 relative z-10">
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Direct Email</p>
                  <a href="mailto:hello@webric.studio" className="inline-flex items-center gap-2 text-lg font-medium text-slate-900 hover:text-slate-600 transition-colors">
                    <Mail size={18} className="text-slate-400" />
                    hello@webric.studio
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-[55%] p-10 md:p-14 lg:p-16 bg-white flex flex-col justify-center">
              {status === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shadow-sm mb-5">
                    <CheckCircle2 size={32} strokeWidth={1.5} className="text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message received!</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours to discuss your project.
                  </p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-8 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-lg mx-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                        Your name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="h-12 px-4 rounded-xl border border-slate-300 text-sm text-black placeholder:text-slate-400 bg-white focus:outline-none focus:ring-0 focus:border-slate-300 outline-none transition-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                        Your email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="h-12 px-4 rounded-xl border border-slate-300 text-sm text-black placeholder:text-slate-400 bg-white focus:outline-none focus:ring-0 focus:border-slate-300 outline-none transition-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="h-12 px-4 rounded-xl border border-slate-300 text-sm text-black placeholder:text-slate-400 bg-white focus:outline-none focus:ring-0 focus:border-slate-300 outline-none transition-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                      Tell me about your project
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="I need a landing page for my SaaS product launching next month..."
                      className="p-4 rounded-xl border border-slate-300 text-sm text-black placeholder:text-slate-400 bg-white focus:outline-none focus:ring-0 focus:border-slate-300 outline-none transition-none resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-2 inline-flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-[#0a0a0a] text-white text-sm font-semibold hover:bg-[#1a1a1a] disabled:opacity-60 shadow-md"
                  >
                    {status === "loading" ? "Sending..." : (
                      <> Send Message <ArrowRight size={16} strokeWidth={2} /> </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
            
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
