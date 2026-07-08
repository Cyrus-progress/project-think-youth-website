import Image from "next/image"
import Link from "next/link"
import { Instagram, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Logo & Description */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image 
                  src="/images/logo.png" 
                  alt="Project Think Youth" 
                  width={48} 
                  height={48}
                  className="rounded-full" 
                />
                <span className="text-xl font-bold">Project Think Youth</span>
              </div>
              <p className="text-background/70 leading-relaxed">
                Empowering youth to go beyond the basics through education and community engagement.
              </p>
            </div>

            {/* Connect */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold mb-4">Connect</h3>
              <div className="flex gap-3 justify-center md:justify-start">
                <Link
                  href="https://www.instagram.com/project_think_youth/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-background/70">
                  <Mail size={18} />
                  <span>projectthinkyouth@gmail.com</span>
                </li>
                <li className="flex items-center gap-3 text-background/70">
                  <MapPin size={18} />
                  <span>Vancouver, BC, Canada</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
            <p>&copy; {new Date().getFullYear()} Project Think Youth. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
