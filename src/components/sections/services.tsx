import {
  Cloud,
  Cpu,
  Globe,
  Smartphone,
  Workflow,
} from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web",
    body: "Creamos sitios web modernos, rápidos y optimizados para convertir visitantes en clientes.",
    items: [
      "Landing Pages",
      "Sitios Corporativos",
      "Tiendas Online",
      "Portales Empresariales",
      "Sistemas Web",
    ],
  },
  {
    icon: Smartphone,
    title: "Aplicaciones",
    body: "Diseñamos aplicaciones intuitivas para mejorar la productividad de empresas y usuarios.",
    items: [
      "Apps Web",
      "Apps Móviles",
      "Paneles Administrativos",
      "Plataformas Empresariales",
      "Sistemas Personalizados",
    ],
  },
  {
    icon: Cpu,
    title: "Inteligencia Artificial",
    body: "Implementamos soluciones basadas en IA para automatizar tareas y mejorar la experiencia de tus clientes.",
    items: [
      "Chatbots Inteligentes",
      "Agentes IA",
      "Asistentes Virtuales",
      "Automatización Inteligente",
      "Integración con modelos de IA",
    ],
  },
  {
    icon: Workflow,
    title: "Automatización",
    body: "Eliminamos procesos repetitivos para que tu equipo pueda enfocarse en lo importante.",
    items: [
      "Automatización de tareas",
      "CRM",
      "Reservas Online",
      "Integraciones API",
      "Gestión de Clientes",
      "Flujos automáticos",
    ],
  },
  {
    icon: Cloud,
    title: "Infraestructura",
    body: "Nos encargamos de mantener todo funcionando.",
    items: [
      "Hosting",
      "Dominios",
      "Seguridad",
      "Backups",
      "Monitoreo",
      "Mantenimiento",
    ],
  },
]

export function Services() {
  return (
    <section id="servicios" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      {/* Fondo sutil para que el glass tenga algo que refractar */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_20%,oklch(0.45_0.1_220_/_0.15),transparent_50%),radial-gradient(ellipse_at_80%_70%,oklch(0.4_0.08_250_/_0.12),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Servicios
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Todo lo que tu empresa necesita en un solo lugar.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={0.04 * i}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}
            >
              <article className="liquid-glass-water group flex h-full flex-col p-7 sm:p-8">
                <div className="liquid-glass-chip mb-5 flex size-11 shrink-0 items-center justify-center !rounded-2xl !px-0 text-sky-200 transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="relative z-[1] size-5" strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300/90">
                  {service.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className="liquid-glass-chip">{item}</span>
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
