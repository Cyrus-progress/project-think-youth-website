import { DollarSign, BookOpen, Heart } from "lucide-react"

const metrics = [
  {
    icon: DollarSign,
    value: "$1,000+",
    label: "Raised",
  },
  {
    icon: BookOpen,
    value: "300+",
    label: "Books Donated",
  },
  {
    icon: Heart,
    value: "100+",
    label: "Youth Impacted",
  },
]

export function Impact() {
  return (
    <section className="bg-primary py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-foreground/10 text-primary-foreground mb-3">
                <metric.icon className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-1">
                {metric.value}
              </div>
              <div className="text-sm md:text-base font-medium text-primary-foreground/80 uppercase tracking-wide">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
