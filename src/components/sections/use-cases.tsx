import {
  Building2,
  Dumbbell,
  Home,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

const cases = [
  {
    icon: UtensilsCrossed,
    title: "Restaurantes",
    items: [
      "Reservas online",
      "Pedidos digitales",
      "Menús interactivos",
      "Panel administrativo",
    ],
  },
  {
    icon: Stethoscope,
    title: "Clínicas",
    items: [
      "Agenda médica",
      "Recordatorios automáticos",
      "Portal para pacientes",
      "Automatización administrativa",
    ],
  },
  {
    icon: Building2,
    title: "Empresas",
    items: [
      "CRM",
      "Gestión interna",
      "Reportes",
      "Automatización de procesos",
    ],
  },
  {
    icon: Dumbbell,
    title: "Gimnasios",
    items: [
      "Aplicación para socios",
      "Control de pagos",
      "Reservas de clases",
      "Gestión completa",
    ],
  },
  {
    icon: Home,
    title: "Inmobiliarias",
    items: [
      "Administración de propiedades",
      "Seguimiento de clientes",
      "Publicaciones automáticas",
      "Panel comercial",
    ],
  },
]

export function UseCases() {
  return (
    <section id="casos" className="relative scroll-mt-24 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_30%,oklch(0.45_0.1_220_/_0.12),transparent_50%),radial-gradient(ellipse_at_20%_80%,oklch(0.4_0.08_250_/_0.1),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Casos de uso
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Soluciones para cualquier industria.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <article className="liquid-glass-water group flex h-full flex-col p-7 sm:p-8">
                <div className="liquid-glass-chip mb-5 flex size-11 shrink-0 items-center justify-center !rounded-2xl !px-0 text-sky-200 transition-transform duration-300 group-hover:scale-110">
                  <item.icon
                    className="relative z-[1] size-5"
                    strokeWidth={1.6}
                  />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.items.map((line) => (
                    <li key={line}>
                      <span className="liquid-glass-chip">{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
