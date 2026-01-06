'use client'

import { Button } from 'theme-ui'

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10" />

      {/* Subtle circles for decoration */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-balance"
          style={{ fontFamily: "var(--font-heading), var(--font-sans)" }}
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Kimball
          <br />
          <span className="text-primary">Hack Club</span>
        </h1>

        <p 
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Building, shipping, and breaking things at Kimball High. A community of makers, hackers, and creators.
        </p>

        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <Button
            as="a"
            href="/projects"
            variant="ctaLg"
            sx={{ textDecoration: 'none' }}
          >
            View Projects
          </Button>
          <Button
            as="a"
            href="#officers"
            variant="outlineLg"
            sx={{ textDecoration: 'none' }}
          >
            Meet the Team
          </Button>
        </div>
      </div>
    </section>
  )
}
