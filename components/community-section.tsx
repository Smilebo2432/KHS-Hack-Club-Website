"use client"

import Link from "next/link"
import { Box } from "theme-ui"
import theme from "@hackclub/theme"

const communityCards = [
  {
    id: 1,
    title: "Follow Our Instagram",
    description: "Stay updated with our latest projects, events, and community highlights on Instagram.",
    gradientColors: ['orange', 'purple'],
    borderColor: 'orange',
    iconColor: "bg-orange-500",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    url: "https://instagram.com/hackclub",
  },
  {
    id: 2,
    title: "Explore Our Open Source Tools",
    description: "We're currently building a game engine, daily streak system, graphing game, and more!",
    gradientColors: ['purple', 'black'],
    borderColor: 'purple',
    iconColor: "bg-purple-500",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    url: "https://github.com/hackclub",
  },
  {
    id: 3,
    title: "Join With 5Star",
    description: "Sign up for Hack Club through 5Star Students and join us Tuesdays after school in N2.",
    gradientColors: ['cyan', 'blue'],
    borderColor: 'cyan',
    iconColor: "bg-cyan-500",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    url: "https://5starstudents.com/kimballhs/activity/79a3b658cb3d49b6be6cf52fbd3e85cb",
  },
]

export function CommunitySection() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12" data-aos="fade-up">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4" style={{ fontFamily: "var(--font-sans)" }}>
            WE&apos;VE GOT A LOT GOING ON - LET&apos;S RECAP
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-balance"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Find your second home at{" "}
            <span className="text-orange-500">Hack Club</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {communityCards.map((card, index) => (
            <Box
              key={card.id}
              as={Link}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1 cursor-pointer bg-card"
              sx={{
                borderColor: card.borderColor,
                '&:hover': {
                  borderColor: card.borderColor,
                },
              }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Gradient Background */}
              <Box
                as="div"
                className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity"
                sx={{
                  backgroundImage: theme.util.gx(card.gradientColors[0], card.gradientColors[1]),
                }}
              />

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col">
                {/* Top Right Arrow Icon */}
                <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/90 group-hover:bg-white transition-colors flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-gray-700 group-hover:text-primary transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </div>

                {/* Icon */}
                <div className={`${card.iconColor} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {card.icon}
                </div>

                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-pretty flex-grow" style={{ fontFamily: "var(--font-sans)" }}>
                  {card.description}
                </p>
              </div>
            </Box>
          ))}
        </div>
      </div>
    </section>
  )
}

