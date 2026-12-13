import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CoursesSection from "@/components/landing/CoursesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main>
      <Navbar />

      <div id="home">
        <HeroSection />
      </div>

      <FeaturesSection />

      <CoursesSection />

      <TestimonialsSection />

      <Footer />
    </main>
  );
}