import { Reveal } from "@/components/reveal"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
              Our Mission
            </p>
            <p className="text-2xl md:text-3xl font-bold text-foreground leading-snug mb-8 text-pretty">
              At Project Think Youth, we believe every young person deserves to feel understood, supported, and included.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty mb-6 indent-8 md:indent-10">
              As a youth-led nonprofit, our mission is to empower children and youth with disabilities and diverse learning needs by raising awareness, promoting inclusivity, and creating opportunities for meaningful connection.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty indent-8 md:indent-10">
              At Project Think Youth, we accomplish our mission through targeted fundraising initiatives and meaningful partnerships with other nonprofit organizations. By raising funds for organizations that support youth, stimulating brain activity through our interactive fidgets, and encouraging non-monetary donations through book drives, we aim to support youth development and create a lasting positive impact on our community.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
