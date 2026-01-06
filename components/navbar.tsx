"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { Text } from "theme-ui"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLightBackground, setIsLightBackground] = useState(true)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      
      // Detect background color behind navbar
      if (navRef.current) {
        const navRect = navRef.current.getBoundingClientRect()
        const centerY = navRect.top + navRect.height / 2
        const centerX = window.innerWidth / 2
        
        // Get the element at the center point of navbar
        const elementBelow = document.elementFromPoint(centerX, centerY + 50)
        
        if (elementBelow) {
          // Get computed styles
          const styles = window.getComputedStyle(elementBelow)
          let bgColor = styles.backgroundColor
          
          // If background is transparent, check parent elements
          let current: Element | null = elementBelow
          while ((!bgColor || bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') && current) {
            const parentStyles = window.getComputedStyle(current)
            bgColor = parentStyles.backgroundColor
            current = current.parentElement
          }
          
          // Convert RGB to lightness
          if (bgColor && bgColor !== 'transparent' && bgColor !== 'rgba(0, 0, 0, 0)') {
            const rgb = bgColor.match(/\d+/g)
            if (rgb && rgb.length >= 3) {
              const r = parseInt(rgb[0])
              const g = parseInt(rgb[1])
              const b = parseInt(rgb[2])
              // Calculate relative luminance
              const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
              setIsLightBackground(luminance > 0.5)
            }
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("resize", handleScroll)
    handleScroll() // Initial check
    
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  const textColor = isLightBackground ? 'black' : 'white'
  const borderColor = isLightBackground ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-40 w-full">
        <div
          className={`px-6 transition-all duration-300 ${
            isScrolled ? "bg-transparent backdrop-blur-sm shadow-lg" : "bg-transparent"
          }`}
          style={{ borderBottom: isScrolled ? `1px solid ${borderColor}` : 'none' }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link
              href="https://hackclub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group"
            >
              <img
                src="https://assets.hackclub.com/flag-orpheus-top.svg"
                alt="Hack Club"
                className="h-24 w-auto transition-transform duration-300 ease-in-out group-hover:rotate-3 group-hover:-translate-y-1 origin-top"
              />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Home
                </Text>
              </Link>
              <Link
                href="#officers"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Officers
                </Text>
              </Link>
              <Link
                href="/projects"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Projects
                </Text>
              </Link>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              style={{ color: textColor }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {isOpen && (
            <div 
              className="md:hidden mt-4 pt-4 flex flex-col gap-3 max-w-7xl mx-auto"
              style={{ borderTop: `1px solid ${borderColor}` }}
            >
              <Link
                href="/"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Home
                </Text>
              </Link>
              <Link
                href="#officers"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Officers
                </Text>
              </Link>
              <Link
                href="/projects"
                className="hover:text-primary transition-colors"
              >
                <Text variant="text.subtitle" sx={{ color: textColor, mt: 0, '&:hover': { color: 'primary' } }}>
                  Projects
                </Text>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
