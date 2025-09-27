import { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Code, TrendingUp } from "lucide-react"
import { CTASection } from "@/components/sections/cta-section"

export const metadata: Metadata = {
  title: "Services",
  description: "Full-stack web development and digital marketing services. Next.js, React, Google Ads, SEO, and performance optimization.",
}

const webDevelopmentServices = [
  "Next.js/React applications with TypeScript",
  "WordPress/WooCommerce custom builds",
  "REST & GraphQL API design and integrations",
  "Performance optimization & Core Web Vitals",
  "Hosting setup & CI/CD pipeline guidance",
  "E-commerce solutions with payment processing",
  "Progressive Web Apps (PWAs)",
  "Server-side rendering and static generation"
]

const digitalMarketingServices = [
  "Google Ads (Search, Display, Shopping campaigns)",
  "Meta Ads (Facebook & Instagram advertising)",
  "SEO audits and on-page optimization",
  "GA4 setup and advanced analytics configuration",
  "Google Tag Manager implementation",
  "Conversion tracking and event setup",
  "Social media content for Instagram, Facebook, LinkedIn",
  "Marketing automation and lead nurturing",
  "Performance reporting and insights"
]

const capabilities = [
  {
    category: "Technical Skills",
    items: [
      { name: "Next.js/React", included: true },
      { name: "TypeScript", included: true },
      { name: "Node.js/API Development", included: true },
      { name: "WordPress/PHP", included: true },
      { name: "Database Design", included: true },
      { name: "Cloud Hosting", included: true },
    ]
  },
  {
    category: "Marketing & Analytics",
    items: [
      { name: "Google Ads Management", included: true },
      { name: "Meta Ads Management", included: true },
      { name: "SEO Optimization", included: true },
      { name: "GA4 & GTM Setup", included: true },
      { name: "Conversion Tracking", included: true },
      { name: "Performance Reporting", included: true },
    ]
  }
]

export default function Services() {
  return (
    <>
      <Hero
        title="Full-Stack Development & Digital Marketing Services"
        subtitle="Comprehensive web development and performance marketing solutions designed to scale your business and maximize ROI."
      />

      <section className="py-16 lg:py-24">
        <div className="container-prose">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Web Development */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-muted text-blue-500">
                    <Code className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">Full-Stack Web Development</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Modern, scalable web applications built with the latest technologies and best practices.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {webDevelopmentServices.map((service) => (
                    <li key={service} className="flex items-start space-x-3">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Digital Marketing */}
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-muted text-green-500">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">Digital Marketing</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Data-driven marketing strategies that generate leads and drive measurable business growth.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {digitalMarketingServices.map((service) => (
                    <li key={service} className="flex items-start space-x-3">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <section className="py-16 lg:py-24 bg-soft">
        <div className="container-prose">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Capabilities Matrix</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of technical and marketing skills I bring to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {capabilities.map((category) => (
              <Card key={category.category} className="h-fit">
                <CardHeader>
                  <CardTitle className="text-xl">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{item.name}</span>
                        {item.included ? (
                          <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                            <Check className="h-3 w-3 mr-1" />
                            Included
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Not Available</Badge>
                        )}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to discuss your project?"
        description="Let's explore how these services can help achieve your business goals and drive measurable results."
        primaryCta={{ text: "Get a Quote", href: "/contact" }}
        secondaryCta={{ text: "Learn About My Process", href: "/about" }}
      />
    </>
  )
}