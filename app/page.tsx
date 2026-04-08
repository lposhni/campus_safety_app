import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import WaitlistCTA from "@/components/WaitlistCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1B3F] text-white">
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <WaitlistCTA />
    </main>
  );
}