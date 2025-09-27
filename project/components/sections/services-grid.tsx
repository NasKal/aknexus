"use client"

import { motion } from "framer-motion"
import { Code, TrendingUp, Zap, Target } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    icon: Code,
    title: "Full-Stack Development",
    description: "Modern web applications built with Next.js, React, and robust backend architectures.",
    features: ["Next.js/React Apps", "API Design", "Performance Optimization", "CI/CD Guidance"],
    color: "text-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Data-driven marketing campaigns that deliver measurable results and growth.",
    features: ["Google & Meta Ads", "SEO Optimization", "Analytics Setup", "Content Strategy"],
    color: "text-green-500",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast websites with perfect Core Web Vitals and Lighthouse scores.",
    features: ["Speed Optimization", "Core Web Vitals", "Image Optimization", "Caching Strategies"],
    color: "text-yellow-500",
  },
  {
    icon: Target,
    title: "Conversion Tracking",
    description: "Comprehensive analytics and tracking setup to measure what matters most.",
    features: ["GA4 Setup", "GTM Configuration", "E-commerce Tracking", "Custom Events"],
    color: "text-purple-500",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export function ServicesGrid() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-prose">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            What I Do Best
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full-stack development and performance marketing services designed to accelerate your business growth.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={service.title} variants={item}>
              <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 h-full">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-2 rounded-lg bg-muted ${service.color}`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <Badge key={feature} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}