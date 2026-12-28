import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background image with slow cinematic zoom + overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-kenburns"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-enter">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-10 bg-background/40" />
            <p className="text-background/80 text-sm md:text-base font-medium tracking-[0.25em] uppercase">
              Beyond the Basics
            </p>
            <span className="h-px w-10 bg-background/40" />
          </div>
        </div>

        <div className="animate-enter" style={{ animationDelay: "0.12s" }}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-background leading-[1.02] tracking-tight mb-6 text-balance">
            Empowering Vancouver Youth
            <br />
            <span className="text-primary">To Lead</span>
          </h1>
        </div>

        <div className="animate-enter" style={{ animationDelay: "0.24s" }}>
          <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            A youth-led nonprofit creating meaningful change through education and community initiatives
          </p>
        </div>

        <div className="animate-enter" style={{ animationDelay: "0.36s" }}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Huts-style pill + circular arrow */}
            <Link
              href="#contact"
              aria-label="Get Involved"
              className="group inline-flex items-center gap-2"
            >
              <span className="inline-flex items-center rounded-full bg-primary text-primary-foreground text-lg px-8 py-4 font-semibold transition-colors group-hover:bg-primary/90">
                Get Involved
              </span>
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full border-background/70 text-background hover:bg-background/10 bg-transparent text-lg px-8 py-6 font-semibold"
            >
              <Link href="#about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-background/50 rounded-full mt-2" />
        </div>
      </div>
    </section>
  )
}
