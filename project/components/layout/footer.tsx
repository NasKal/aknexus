import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"
import { Logo } from "@/components/logo"

// TODO: Replace placeholder social links with actual URLs
const socialLinks = [
  { name: "GitHub", href: "#", icon: Github },
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "LinkedIn", href: "#", icon: Linkedin },
]

const companyLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  // TODO: Uncomment when work section is ready
  // { name: "Work", href: "/work" },
]

export function Footer() {
  return (
    <footer className="bg-soft border-t">
      <div className="container-prose py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company */}
          <div className="space-y-4">
            <Logo variant="wordmark" />
            <p className="text-sm text-muted-foreground max-w-xs">
              Full-stack builds & performance marketing—one partner, AK Nexus.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Connect</h3>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                athkaloulis@gmail.com
              </p>
              <div className="flex items-center space-x-3">
                {socialLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span className="sr-only">{item.name}</span>
                    <item.icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p className="text-xs text-muted-foreground">
            © 2025 AK Nexus. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2 sm:mt-0">
            Built with Next.js & TypeScript
          </p>
        </div>
      </div>
    </footer>
  )
}