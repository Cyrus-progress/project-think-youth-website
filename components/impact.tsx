"use client"

import { DollarSign, BookOpen, Heart } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const metrics = [
  {
    icon: DollarSign,
    target: 3000,
    prefix: "$",
    suffix: "+",
    label: "Raised",
  },
  {
    icon: BookOpen,
    target: 300,
    prefix: "",
    suffix: "+",
    label: "Books Donated",
  },
  {
    icon: Heart,
    target: 100,
    prefix: "",
    suffix: "+",
    label: "Youth Impacted",
  },
]

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setValue(target)
      return
    }

    const duration = 1500
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])

  return value
}

function Metric({ metric, active }: { metric: (typeof metrics)[number]; active: boolean }) {
  const value = useCountUp(metric.target, active)
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-foreground/10 text-primary-foreground mb-3">
        <metric.icon className="w-6 h-6 md:w-7 md:h-7" />
      </div>
      <div className="text-3xl md:text-5xl font-bold text-primary-foreground mb-1 tabular-nums">
        {metric.prefix}
        {value.toLocaleString()}
        {metric.suffix}
      </div>
      <div className="text-sm md:text-base font-medium text-primary-foreground/80 uppercase tracking-wide">
        {metric.label}
      </div>
    </div>
  )
}

export function Impact() {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-primary py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
          {metrics.map((metric, index) => (
            <Metric key={index} metric={metric} active={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
