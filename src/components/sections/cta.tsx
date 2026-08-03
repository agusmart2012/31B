import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

export function Cta() {
  return (
    <section id="contacto" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="card-lift relative overflow-hidden rounded-[2rem] border border-white/10 px-8 py-14 sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.45_0.1_220_/_0.35),transparent_55%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.3_0.06_250_/_0.4),transparent_50%)]"
              aria-hidden="true"
            />

            <div className="relative max-w-2xl">
              <h2 className="font-display text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
                Hablemos de tu próximo proyecto
              </h2>
              <p className="mt-5 text-pretty text-zinc-400 sm:text-lg">
                La tecnología correcta puede transformar la manera en que trabaja
                tu empresa.
              </p>
              <p className="mt-3 text-pretty text-zinc-400 sm:text-lg">
                En 31B desarrollamos soluciones digitales pensadas para crecer
                junto a tu negocio.
              </p>

              <div className="mt-10">
                <a
                  href="mailto:contacto@31b.com"
                  className="liquid-glass group inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium"
                >
                  Solicitar una reunión
                  <ArrowUpRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
