import { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProcessSteps } from "@/components/sections/process-steps"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "About",
  description: "Learn about AK Nexus - full-stack developer and digital marketing specialist with expertise in Next.js, React, and performance marketing.",
}

const technologies = [
  "Next.js", "React", "TypeScript", "Node.js", "WordPress", "PHP",
  "Google Ads", "Meta Ads", "GA4", "GTM", "SEO", "Figma"
]

const values = [
  {
    title: "Technical Excellence",
    description: "Every line of code is written with performance, maintainability, and scalability in mind."
  },
  {
    title: "Data-Driven Results",
    description: "Decisions backed by analytics, A/B testing, and measurable KPIs that matter to your business."
  },
  {
    title: "Transparent Communication",
    description: "Regular updates, clear timelines, and honest feedback throughout every project phase."
  }
]

export default function About() {
  return (
    <>
      <Hero
        title="Building Digital Experiences That Convert"
        subtitle="I'm a full-stack developer and digital marketing specialist focused on creating high-performance web applications and data-driven marketing campaigns."
      />

      <section className="py-16 lg:py-24">
        <div className="container-prose">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">My Approach</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With years of experience in both technical development and performance marketing, 
                I bridge the gap between beautiful, functional websites and marketing campaigns that actually work.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every project starts with understanding your business goals. Whether you need a lightning-fast 
                e-commerce platform, a content management system, or a comprehensive digital marketing strategy, 
                I focus on solutions that drive real business value.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe in clean code, measurable results, and transparent communication. No technical jargon, 
                no hidden surprises—just honest work that helps your business grow.
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Technologies & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-soft">
        <div className="container-prose">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every project and client relationship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={value.title} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-brand-gradient rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <CTASection
        title="Let's work together"
        description="Ready to take your digital presence to the next level? I'd love to hear about your project and discuss how I can help you achieve your goals."
        primaryCta={{ text: "Start a Conversation", href: "/contact" }}
        secondaryCta={{ text: "View My Services", href: "/services" }}
      />
    </>
  )
}