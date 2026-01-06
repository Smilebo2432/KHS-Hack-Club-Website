import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { OfficersSection } from "@/components/officers-section"
import { CommunitySection } from "@/components/community-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <OfficersSection />
        <CommunitySection />
      </main>
    </div>
  )
}
