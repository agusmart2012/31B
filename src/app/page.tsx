import { Header } from "@/components/ui/header-1"
import { HeroSection, LogosSection } from "@/components/ui/hero-1"
import { Footer } from "@/components/layout/footer"
import { About } from "@/components/sections/about"
import { Services } from "@/components/sections/services"
import { WhyUs } from "@/components/sections/why-us"
import { Process } from "@/components/sections/process"
import { UseCases } from "@/components/sections/use-cases"
import { Tech } from "@/components/sections/tech"
import { Benefits } from "@/components/sections/benefits"
import { Numbers } from "@/components/sections/numbers"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { Cta } from "@/components/sections/cta"
import { BottomClaim } from "@/components/sections/bottom-claim"

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <Header />
      <main className="grow">
        <HeroSection />
        <LogosSection />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <UseCases />
        <Tech />
        <Benefits />
        <Numbers />
        <Testimonials />
        <Faq />
        <Cta />
        <BottomClaim />
      </main>
      <Footer />
    </div>
  )
}
