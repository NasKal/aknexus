import { Hero } from "@/components/sections/hero"
import { ServicesGrid } from "@/components/sections/services-grid"
import { ProcessSteps } from "@/components/sections/process-steps"
import { LogoCloud } from "@/components/sections/logo-cloud"
import { CTASection } from "@/components/sections/cta-section"

export default function Home() {
  return (
    <>
      <Hero
        title="Full-stack builds & performance marketing—one partner, AK Nexus."
        subtitle="I design, develop and grow brands with modern web stacks, clean analytics and measurable campaigns."
        cta={{
          primary: { text: "Start Your Project", href: "/contact" },
          secondary: { text: "View Services", href: "/services" },
        }}
        gradient
      />
      
      <ServicesGrid />
      
      <ProcessSteps />
      
      <LogoCloud />
      
      <CTASection
        title="Ready to accelerate your growth?"
        description="Let's build something exceptional together. From concept to launch, I'll help you create digital experiences that convert."
        primaryCta={{ text: "Get Started Today", href: "/contact" }}
        secondaryCta={{ text: "Learn More", href: "/about" }}
      />
    </>
  )
}