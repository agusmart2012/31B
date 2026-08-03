import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

const empresa = [
  { href: "#", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#casos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
]

const servicios = [
  { href: "#servicios", label: "Desarrollo Web" },
  { href: "#servicios", label: "Aplicaciones" },
  { href: "#servicios", label: "Inteligencia Artificial" },
  { href: "#servicios", label: "Automatización" },
  { href: "#servicios", label: "Infraestructura" },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/31b-wordmark.png"
              alt="31B"
              width={320}
              height={320}
              className="h-20 w-auto object-contain sm:h-24"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-400">
              Desarrollamos software, aplicaciones, automatizaciones e
              inteligencia artificial para empresas que buscan innovar, optimizar
              procesos y crecer.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-sm font-medium text-white">Empresa</p>
            <ul className="mt-4 space-y-2.5">
              {empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-sm font-medium text-white">Servicios</p>
            <ul className="mt-4 space-y-2.5">
              {servicios.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-sm font-medium text-white">Contacto</p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:contacto@31b.com"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-sky-300" />
                  contacto@31b.com
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sky-300" />
                Montevideo, Uruguay
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-zinc-400">
              © 2026 31B — All Rights Reserved.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
