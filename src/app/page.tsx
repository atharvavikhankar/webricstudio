import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative">
      <Navbar />
      <Hero />
      <Work />
      <Services />
      <Process />
      <About />
      <TestimonialCarousel />
      <Footer />
    </main>
  );
}
