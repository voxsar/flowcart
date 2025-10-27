import { ComparisonSection } from "@/components/comparison-section";
import ContactSection from "@/components/contact";
import { CTASection } from "@/components/cta-section";
import { FAQSection } from "@/components/faq-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { Navigation } from "@/components/navigation";
import { PricingSection } from "@/components/pricing-section";
import { ProblemSolutionSection } from "@/components/problem-solution-section";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  return (
    <div className="bg-gray-900 text-gray-100 font-sans overflow-x-hidden scroll-smooth">
      <Navigation />
      <HeroSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ComparisonSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      <CTASection />
      <Footer />
    </div>
  );
}
