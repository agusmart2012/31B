import { Reveal } from "@/components/motion/reveal"

export function About() {
  return (
    <section id="nosotros" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium tracking-wide text-sky-300">
              Sobre nosotros
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
              Construimos el software que tu empresa necesita.
            </h2>
          </Reveal>

          <div className="space-y-5 lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                En 31B creemos que la tecnología debe simplificar el trabajo, no
                complicarlo.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                No desarrollamos productos genéricos. Analizamos cada empresa,
                entendemos sus procesos y diseñamos soluciones digitales
                completamente adaptadas a sus objetivos.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                Nuestro enfoque combina desarrollo moderno, automatización e
                inteligencia artificial para crear herramientas que realmente
                generan valor.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
