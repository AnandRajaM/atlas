import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DashboardSection } from "@/components/dashboard-section"
import { EfficiencySection } from "@/components/efficiency-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <HeroSection />
      <DashboardSection />
      <EfficiencySection />
      <Footer />
    </main>
  )
}
