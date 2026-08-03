"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "¿Cuánto demora un proyecto?",
    a: "Depende del alcance. Algunos proyectos pueden completarse en pocas semanas, mientras que soluciones más complejas requieren una planificación mayor.",
  },
  {
    q: "¿Desarrollan software a medida?",
    a: "Sí. Cada proyecto se diseña según las necesidades específicas de cada empresa.",
  },
  {
    q: "¿También desarrollan aplicaciones móviles?",
    a: "Sí. Creamos aplicaciones tanto para Android como para iOS, además de aplicaciones web.",
  },
  {
    q: "¿Implementan inteligencia artificial?",
    a: "Sí. Integramos modelos de IA para automatizar procesos, mejorar la atención al cliente y optimizar operaciones.",
  },
  {
    q: "¿Ofrecen soporte?",
    a: "Sí. Brindamos mantenimiento, actualizaciones y soporte continuo después de la entrega.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Preguntas frecuentes
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Resolvemos tus dudas
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={0.03 * i}>
                <div className="card-lift overflow-hidden rounded-2xl border border-white/10 bg-card/40">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] sm:px-6 sm:py-5"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-medium text-white sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-zinc-400 transition-transform duration-300",
                        isOpen && "rotate-180 text-sky-300"
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
