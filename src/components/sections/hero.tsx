import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(56,189,248,0.2),transparent)]" />
        <div className="absolute -left-32 top-1/4 size-[28rem] rounded-full bg-sky-500/10 blur-[100px]" />
        <div className="absolute -right-24 bottom-1/4 size-[22rem] rounded-full bg-cyan-500/10 blur-[90px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-sky-300 sm:text-sm">
            <span className="size-1.5 rounded-full bg-sky-400" />
            Soluciones tecnológicas para empresas
          </p>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.1]">
            Tecnología que impulsa empresas.
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
            Desarrollamos software, aplicaciones, automatizaciones e inteligencia
            artificial para transformar la manera en que las empresas trabajan,
            venden y crecen.
          </p>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
            Creamos soluciones modernas, escalables y diseñadas para resolver
            problemas reales, optimizar procesos y generar resultados.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#contacto"
              className="liquid-glass group inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-white"
            >
              Comenzar un proyecto
              <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#servicios"
              className="liquid-glass-nav inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-medium text-white"
            >
              Conocer nuestros servicios
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
