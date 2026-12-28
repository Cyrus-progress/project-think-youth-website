import Image from "next/image"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const events = [
  {
    title: "Spring Fundraiser",
    description:
      "Our Spring Fundraiser raised over $2,000 in support of the Tumbler Ridge community following the tragic February 2026 school shooting. With 10+ volunteers, we sold 30+ handmade bouquets. Thank you to everyone who donated, shared, and showed up.",
    date: "April 2026",
    location: "Vancouver, BC",
    image: "/images/spring-fundraiser.png",
    instagramUrl: "https://www.instagram.com/project_think_youth/",
    status: "completed",
  },
  {
    title: "Christmas Fundraiser",
    description:
      "Our Christmas Fundraiser was a huge success - sold out all 3 days! We sold handmade crafts including Christmas trees and decorations, with all proceeds going to support youth in our community.",
    date: "December 2025",
    location: "Vancouver, BC",
    image: "/images/christmas-fundraiser.png",
    instagramUrl: "https://www.instagram.com/p/DS4Rb4HlZ4Y/",
    status: "completed",
  },
  {
    title: "Book Drive",
    description:
      "Project Think Youth collected new and gently used books for all ages and genres. Thank you for joining us in spreading the joy of reading!",
    date: "October 2025 - Completed",
    location: "Marpole Oakridge Community Centre, Vancouver BC",
    image: "/images/book-drive.png",
    instagramUrl: "https://www.instagram.com/p/DS07X3QgZMp/",
    status: "completed",
  },
]

export function Events() {
  return (
    <section id="events" className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
            Get Involved
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Events
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making a difference in the lives of young people across our community
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <Reveal key={index} delay={index * 120}>
              <a
                href={event.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card border border-border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                {/* Image with hover zoom */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {event.status}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">{event.title}</h3>

                  <div className="flex flex-col gap-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 line-clamp-3">{event.description}</p>

                  {/* Huts-style pill + circular arrow */}
                  <div className="mt-auto flex items-center gap-2">
                    <span className="text-sm font-semibold text-primary">Learn More</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-14">
          <p className="text-muted-foreground mb-4">
            Want to be part of our next event? Follow us to stay in the loop.
          </p>
          <a
            href="https://www.instagram.com/project_think_youth/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Follow us on Instagram
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
