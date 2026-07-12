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
      <FlyingButterfly top="6rem" size={120} duration={13} delay={-3} />
      <FlyingButterfly top="42%" size={74} duration={18} delay={-8} />
      <FlyingButterfly top="70%" size={56} duration={22} delay={-13} />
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
