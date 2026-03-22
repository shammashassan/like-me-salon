import { Hero } from "@/components/sections/Hero";
import { ParallaxScrollFeatureSection } from "@/components/ui/parallax-scroll-feature-section";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Transformation } from "@/components/sections/Transformation";
import Testimonials from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Team } from "@/components/sections/Team";
import { Reservation } from "@/components/sections/Reservation";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <div className="relative z-10 bg-background">
        <ParallaxScrollFeatureSection />
        <WhyChooseUs />
        <Transformation />
        <Testimonials />
        <Pricing />
        <Team />
        <Reservation />
        <Footer />
      </div>
    </main>
  );
}
