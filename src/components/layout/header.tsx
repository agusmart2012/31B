"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
  { href: "#casos", label: "Casos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <Image
            src="/31.png"
            alt="31B"
            width={48}
            height={48}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            priority
          />
          <span className="hidden text-xs tracking-wide text-white/50 sm:inline">
            AI · Software · Automation
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="liquid-glass-nav rounded-full px-3.5 py-1.5 text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="#contacto"
            className="liquid-glass inline-flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium"
          >
            Solicitar una reunión
          </Link>
        </div>

        <button
          type="button"
          className="liquid-glass relative z-10 inline-flex size-10 items-center justify-center rounded-full lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="px-5 pb-6 lg:hidden">
          <nav className="liquid-glass flex flex-col gap-2 rounded-2xl p-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-3 text-base text-white/80 transition-colors",
                  "hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contacto"
              onClick={() => setOpen(false)}
              className="liquid-glass mt-1 flex h-11 items-center justify-center rounded-full text-sm font-medium"
            >
              Solicitar una reunión
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
