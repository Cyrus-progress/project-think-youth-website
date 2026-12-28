'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Users, Lightbulb, Heart } from 'lucide-react'

export function Apply() {
  return (
    <section id="apply" className="py-20 md:py-32 bg-gradient-to-br from-primary via-primary to-primary/90">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed text-balance">
              Join Project Think Youth and become part of a movement dedicated to empowering young people through education, mentorship, and meaningful community impact.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20">
              <div className="bg-primary-foreground/20 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Users size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-3">
                Join a Community
              </h3>
              <p className="text-primary-foreground/80">
                Connect with passionate young people who are committed to creating positive change in Vancouver.
              </p>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20">
              <div className="bg-primary-foreground/20 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Lightbulb size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-3">
                Develop Skills
              </h3>
              <p className="text-primary-foreground/80">
                Gain leadership experience, build new skills, and develop your abilities through hands-on projects.
              </p>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/20">
              <div className="bg-primary-foreground/20 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Heart size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-3">
                Give Back
              </h3>
              <p className="text-primary-foreground/80">
                Make a real impact in your community by supporting vulnerable populations and youth in need.
              </p>
            </div>
          </div>

          {/* What We're Looking For */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-primary-foreground/20 mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
              Who Should Apply?
            </h3>
            <ul className="space-y-4 text-primary-foreground/90 text-lg">
              <li className="flex items-start gap-4">
                <span className="text-primary-foreground font-bold text-xl">✓</span>
                <span>Young people passionate about making a difference in your community</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary-foreground font-bold text-xl">✓</span>
                <span>Individuals interested in education, mentorship, and youth empowerment</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary-foreground font-bold text-xl">✓</span>
                <span>People who want to develop leadership skills and make lasting friendships</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-primary-foreground font-bold text-xl">✓</span>
                <span>Anyone ready to go beyond the basics and create real change</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Take the first step and join us today. Fill out the application form below to get started.
            </p>
            <Button
              asChild
              className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-10 py-7 h-auto font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSccPJ41FmzoiVp0q57RleWjZga-8o5I_EWFtC6Ub2L3gbfafQ/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3"
              >
                Apply Now
                <ArrowRight size={24} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
