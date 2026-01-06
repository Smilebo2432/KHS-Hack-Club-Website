"use client"

import { useState } from "react"
import { ProjectModal } from "@/components/project-modal"

const projects = [
  {
    id: 1,
    title: "AI Study Buddy",
    description: "Smart flashcard app powered by GPT",
    color: "from-primary/20 to-primary/5",
    size: "col-span-2 row-span-2",
    url: "https://example.com",
  },
  {
    id: 2,
    title: "Campus Map",
    description: "Interactive school navigation",
    color: "from-accent/30 to-accent/10",
    size: "col-span-1 row-span-1",
    url: "https://example.com",
  },
  {
    id: 3,
    title: "Schedule Optimizer",
    description: "Find the perfect class schedule",
    color: "from-secondary/20 to-secondary/5",
    size: "col-span-1 row-span-1",
    url: "https://example.com",
  },
  {
    id: 4,
    title: "Club Dashboard",
    description: "Track attendance and events",
    color: "from-chart-4/20 to-chart-4/5",
    size: "col-span-1 row-span-2",
    url: "https://example.com",
  },
  {
    id: 5,
    title: "Homework Helper",
    description: "Collaborative problem solving",
    color: "from-chart-5/20 to-chart-5/5",
    size: "col-span-2 row-span-1",
    url: "https://example.com",
  },
  {
    id: 6,
    title: "Grade Calculator",
    description: "Track your GPA and progress",
    color: "from-primary/15 to-accent/10",
    size: "col-span-1 row-span-1",
    url: "https://example.com",
  },
]

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-heading), var(--font-sans)" }}
          >
            Projects Library
          </h2>
          <p className="text-muted-foreground text-lg">Cool stuff we&apos;ve built together</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`${project.size} group relative overflow-hidden rounded-2xl border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] hover:rotate-1 cursor-pointer bg-card`}
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

              <div className="relative h-full p-6 flex flex-col justify-between">
                <div>
                  <h3
                    className="text-xl font-bold mb-2 text-left group-hover:text-primary transition-colors"
                    style={{ fontFamily: "var(--font-heading), var(--font-sans)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-left text-pretty">{project.description}</p>
                </div>

                <div className="flex items-center gap-2 text-primary text-sm group-hover:gap-3 transition-all" style={{ fontFamily: "var(--font-sans)" }}>
                  <span>View Project</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
