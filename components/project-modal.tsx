"use client"

import { useEffect } from "react"

interface ProjectModalProps {
  project: {
    id: number
    title: string
    description: string
    url: string
  } | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [project])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[80vh] bg-card/95 backdrop-blur-xl rounded-3xl border-2 border-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
          <div>
            <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading), var(--font-sans)" }}>
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-xl transition-all duration-200 hover:rotate-90 group"
          >
            <svg
              className="w-6 h-6 group-hover:text-primary transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="h-[calc(100%-88px)] p-6">
          <div className="w-full h-full rounded-2xl border-2 border-border bg-muted/20 overflow-hidden">
            <iframe
              src={project.url}
              className="w-full h-full"
              title={project.title}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
