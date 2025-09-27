"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface HeroProps {
  title: string
  subtitle: string
  cta?: {
    primary: { text: string; href: string }
    secondary?: { text: string; href: string }
  }
  gradient?: boolean
  className?: string
}

export function Hero({
  title,
  subtitle,
  cta,
  gradient = false,
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden",
        gradient && "bg-brand-gradient text-white",
        className
      )}
    >
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
      )}
      
      <div className="container-prose relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.25, 0.25, 0.75] }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={cn(
              "text-lg sm:text-xl leading-relaxed mb-8",
              gradient ? "text-white/90" : "text-muted-foreground"
            )}
          >
            {subtitle}
          </motion.p>

          {cta && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button asChild size="lg" variant={gradient ? "outline" : "default"}>
                <Link href={cta.primary.href} className="group">
                  {cta.primary.text}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              {cta.secondary && (
                <Button asChild size="lg" variant="ghost">
                  <Link href={cta.secondary.href}>
                    {cta.secondary.text}
                  </Link>
                </Button>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}