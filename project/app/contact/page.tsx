import { Metadata } from "next"
import { Hero } from "@/components/sections/hero"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Clock, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with AK Nexus for your web development and digital marketing needs. Let's discuss your project today.",
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "athkaloulis@gmail.com",
    description: "Preferred method for project inquiries"
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    description: "I aim to respond to all inquiries quickly"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Available Worldwide",
    description: "Remote work with global clients"
  }
]

export default function Contact() {
  return (
    <>
      <Hero
        title="Let's Build Something Great Together"
        subtitle="Ready to start your project? Get in touch and let's discuss how I can help you achieve your digital goals."
      />

      <section className="py-16 lg:py-24">
        <div className="container-prose">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Get a Quote</h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  I'm always excited to discuss new projects and opportunities. 
                  Whether you need a complete website overhaul, a targeted marketing campaign, 
                  or just some technical advice, I'm here to help.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <Card key={info.title} className="group hover:shadow-md transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-muted text-primary">
                          <info.icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg">{info.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="font-medium text-foreground mb-1">{info.value}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}