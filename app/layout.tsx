import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { HackClubThemeProvider } from "@/components/hackclub-theme-provider"
import { AOSInit } from "@/components/aos-init"
import Footer from "@/components/footer"
import "@hackclub/theme/fonts/reg-bold.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Kimball Hack Club",
  description: "Building, shipping, and breaking things at Kimball High",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AOSInit />
        <HackClubThemeProvider>
          {children}
          <Footer />
        </HackClubThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
