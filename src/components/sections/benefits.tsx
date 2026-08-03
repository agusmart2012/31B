import { Gauge, Lock, Rocket, Sparkles } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

const benefits = [
  {
    icon: Sparkles,
    title: "Más eficiencia",
    body: "Reducimos tiempos operativos mediante automatización inteligente.",
  },
  {
    icon: Gauge,
    title: "Mejor experiencia",
    body: "Creamos plataformas intuitivas para clientes y equipos.",
  },
  {
    icon: Rocket,
    title: "Mayor escalabilidad",
    body: "Desarrollamos soluciones preparadas para acompañar el crecimiento de tu empresa.",
  },
  {
    icon: Lock,
    title: "Seguridad",
    body: "Implementamos buenas prácticas para proteger tu información y garantizar estabilidad.",
  },
]

export function Benefits() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Beneficios
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Tecnología que genera resultados.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {benefits.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article className="card-lift group flex h-full gap-4 rounded-2xl border border-white/10 bg-card/40 p-7 sm:p-8">
                <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300 transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="size-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
