import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ResourcesSection } from "@/components/resources-section"
import { HowToBuySection } from "@/components/how-to-buy-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf5f0]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ResourcesSection />
      <HowToBuySection />
      <Footer />
    </main>
  )
}
