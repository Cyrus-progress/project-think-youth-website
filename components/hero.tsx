import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <p className="text-background/70 text-sm md:text-base font-medium tracking-widest uppercase mb-4">
          Beyond the Basics
        </p>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-background leading-tight mb-6">
          Empowering Vancouver Youth
          <br />
          <span className="text-primary">To Lead</span>
        </h1>

        <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          A youth-led nonprofit creating meaningful change through education and community initiatives
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 font-semibold"
          >
            <Link href="#contact">Get Involved</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-background text-background hover:bg-background/10 bg-transparent text-lg px-8 py-6 font-semibold"
          >
            <Link href="#about">Learn More</Link>
          </Button>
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
