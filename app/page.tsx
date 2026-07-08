import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Impact } from "@/components/impact"
import { Events } from "@/components/events"
import { Team } from "@/components/team"
import { Apply } from "@/components/apply"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FlyingButterfly } from "@/components/flying-butterfly"

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <FlyingButterfly />
      <Header />
      <Hero />
      <About />
      <Impact />
      <Events />
      <Team />
      <Apply />
      <Contact />
      <Footer />
    </main>
  )
}
