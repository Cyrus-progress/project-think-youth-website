import { BookOpen, Heart, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const focusAreas = [
  {
    icon: BookOpen,
    title: "Education",
    description: "Improving access to learning resources through initiatives like our book drives.",
  },
  {
    icon: Heart,
    title: "Community",
    description: "Supporting vulnerable populations through fundraisers and service projects.",
  },
  {
    icon: ArrowRight,
    title: "Growth",
    description: "Expanding opportunities for at-risk youth to learn, lead, and create change.",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Mission Text - 60% */}
            <div className="lg:col-span-3">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                Our Mission
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
                Project Think Youth is a youth-led non-profit organization dedicated to empowering young people.
              </h2>
              <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6">
                <p>
                  From book drives supporting the youth homelessness population to programs promoting mental health and education, we create meaningful change in our communities.
                </p>
                <p>
                  Looking ahead, we aim to expand our educational initiatives and create more opportunities for at-risk youth. Project Think Youth looks forward to continuing to grow as a youth-driven organization that empowers young people to learn, lead, and create lasting change.
                </p>
              </div>
            </div>

            {/* Focus Cards - 40% */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {focusAreas.map((area, index) => (
                <Reveal
                  key={index}
                  delay={index * 100}
                  className="bg-card border border-border rounded-2xl p-6 border-l-4 border-l-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <area.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{area.title}</h3>
                  </div>
                  <p className="text-muted-foreground pl-14">{area.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
