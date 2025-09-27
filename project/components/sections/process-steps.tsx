"use client"

import { motion } from "framer-motion"
import { Search, Lightbulb, Code2, Rocket } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Discovery & Research",
    description: "Deep dive into your business goals, target audience, and competitive landscape.",
  },
  {
    icon: Lightbulb,
    title: "Strategy & Planning",
    description: "Develop comprehensive technical and marketing strategies tailored to your needs.",
  },
  {
    icon: Code2,
    title: "Build & Optimize",
    description: "Create high-performance solutions with clean code and optimized user experiences.",
  },
  {
    icon: Rocket,
    title: "Launch & Scale",
    description: "Deploy, monitor, and continuously optimize for growth and performance.",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0 },
}

export function ProcessSteps() {
  return (
    <section className="py-16 lg:py-24 bg-soft">
      <div className="container-prose">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven 4-step methodology that ensures every project delivers exceptional results.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div key={step.title} variants={item} className="relative">
              <div className="text-center">
                <div className="relative mb-4">
                  <div className="w-16 h-16 bg-brand-gradient rounded-full flex items-center justify-center text-white mx-auto">
                    <step.icon className="h-8 w-8" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {/* Connector line for larger screens */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 w-full h-0.5 bg-gradient-to-r from-primary to-transparent translate-x-8 z-0" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}