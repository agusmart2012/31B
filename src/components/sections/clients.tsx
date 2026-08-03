import { Reveal } from "@/components/motion/reveal"

export function Clients() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-sm text-zinc-400">
            Empresas que confían en la tecnología para crecer
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex h-16 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] sm:h-20"
              >
                <span className="text-xs text-white/25">Logo cliente</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-white/30">
            Espacio para logos de clientes futuros.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
