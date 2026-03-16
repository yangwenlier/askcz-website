import HeroSection from "@/components/marketing/HeroSection";
import FeaturesSection from "@/components/marketing/FeaturesSection";
import SolutionsSection from "@/components/marketing/SolutionsSection";
import TestimonialsSection from "@/components/marketing/TestimonialsSection";
import CTASection from "@/components/marketing/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
