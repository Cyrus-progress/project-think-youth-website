import Image from "next/image"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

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
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
            Get Involved
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Events
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in making a difference in the lives of young people across our community
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="grid md:grid-cols-5 gap-0">
                {/* Image - 35% */}
                <div className="relative h-64 md:h-auto md:col-span-2">
                  <Image 
                    src={event.image || "/placeholder.svg"} 
                    alt={event.title} 
                    fill 
                    className="object-cover" 
                  />
                </div>
                
                {/* Content - 65% */}
                <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                      {event.title}
                    </h3>
                    <span
                      className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide ${
                        event.status === "upcoming"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <Button
                    asChild
                    variant="outline"
                    className="w-fit bg-transparent group"
                  >
                    <a 
                      href={event.instagramUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want to be part of our next event? Follow us to stay in the loop.
          </p>
          <Button asChild variant="outline" className="bg-transparent group">
            <a
              href="https://www.instagram.com/project_think_youth/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              Follow us on Instagram
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
