"use client"

import { motion } from "framer-motion"
import Image from "next/image"

// TODO: Replace with actual client logos
const logos = [
  { name: "Company 1", src: "https://via.placeholder.com/120x40?text=Logo+1" },
  { name: "Company 2", src: "https://via.placeholder.com/120x40?text=Logo+2" },
  { name: "Company 3", src: "https://via.placeholder.com/120x40?text=Logo+3" },
  { name: "Company 4", src: "https://via.placeholder.com/120x40?text=Logo+4" },
  { name: "Company 5", src: "https://via.placeholder.com/120x40?text=Logo+5" },
  { name: "Company 6", src: "https://via.placeholder.com/120x40?text=Logo+6" },
]

export function LogoCloud() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-prose">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-lg font-semibold text-muted-foreground mb-8">
            Trusted by growing businesses
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={120}
                height={40}
                className="h-8 w-auto opacity-50 hover:opacity-100 transition-opacity duration-300 filter grayscale hover:grayscale-0"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}