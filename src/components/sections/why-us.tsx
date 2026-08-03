import { Reveal } from "@/components/motion/reveal"

export function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="card-lift relative overflow-hidden rounded-[2rem] border border-white/10 px-8 py-14 sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.4_0.08_220_/_0.25),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-sm font-medium tracking-wide text-sky-300">
                Por qué elegirnos
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
                La diferencia no está en la tecnología.
                <br />
                Está en cómo la utilizamos.
              </h2>
              <p className="mt-6 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                Cada proyecto que desarrollamos tiene un único objetivo: hacer
                que tu empresa funcione mejor.
              </p>
              <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                No agregamos funciones innecesarias. Creamos herramientas
                simples, eficientes y preparadas para crecer junto a tu negocio.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
