import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { RocketIcon, ArrowRightIcon, MailIcon } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

export function HeroSection() {
  return (
    <section className="relative mx-auto w-full max-w-5xl">
      {/* Top Shades */}
      <div
        aria-hidden="true"
        className="absolute inset-0 isolate hidden overflow-hidden contain-strict lg:block"
      >
        <div className="absolute inset-0 -top-14 -z-10 isolate bg-[radial-gradient(35%_80%_at_49%_0%,--theme(--color-foreground/.08),transparent)] contain-strict" />
      </div>

      {/* X Bold Faded Borders */}
      <div
        aria-hidden="true"
        className="absolute inset-0 mx-auto hidden min-h-screen w-full max-w-5xl lg:block"
      >
        <div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 left-0 z-10 h-full w-px bg-foreground/15" />
        <div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 right-0 z-10 h-full w-px bg-foreground/15" />
      </div>

      {/* main content */}
      <div className="relative flex flex-col items-center justify-center gap-5 pt-28 pb-24 sm:pt-32 sm:pb-28">
        {/* X Content Faded Borders */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-1 size-full overflow-hidden"
        >
          <div className="absolute inset-y-0 left-4 w-px bg-linear-to-b from-transparent via-border to-border md:left-8" />
          <div className="absolute inset-y-0 right-4 w-px bg-linear-to-b from-transparent via-border to-border md:right-8" />
          <div className="absolute inset-y-0 left-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:left-12" />
          <div className="absolute inset-y-0 right-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:right-12" />
        </div>

        <a
          className={cn(
            "group mx-auto flex w-fit items-center gap-3 rounded-full border bg-card px-3 py-1 shadow",
            "fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards transition-all delay-500 duration-500 ease-out"
          )}
          href="#servicios"
        >
          <RocketIcon className="size-3 text-muted-foreground" />
          <span className="text-xs">Software · AI · Automation</span>
          <span className="block h-5 border-l" />
          <ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
        </a>

        <h1
          className={cn(
            "font-display fade-in slide-in-from-bottom-10 animate-in text-balance fill-mode-backwards text-center text-4xl font-medium tracking-tight delay-100 duration-500 ease-out md:text-5xl lg:text-6xl",
            "text-shadow-[0_0px_50px_theme(--color-foreground/.2)]"
          )}
        >
          Tecnología que <br /> impulsa empresas.
        </h1>

        <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-xl animate-in fill-mode-backwards text-center text-base text-foreground/80 tracking-wider delay-200 duration-500 ease-out sm:text-lg md:text-xl">
          Desarrollamos software, aplicaciones, automatizaciones e inteligencia
          artificial para transformar la manera en que las empresas trabajan,
          venden y crecen.
        </p>

        <p className="fade-in slide-in-from-bottom-10 mx-auto max-w-lg animate-in fill-mode-backwards text-center text-sm text-zinc-400 delay-250 duration-500 ease-out sm:text-base">
          Creamos soluciones modernas, escalables y diseñadas para resolver
          problemas reales, optimizar procesos y generar resultados.
        </p>

        <div className="fade-in slide-in-from-bottom-10 flex animate-in flex-row flex-wrap items-center justify-center gap-3 fill-mode-backwards pt-2 delay-300 duration-500 ease-out">
          <Button className="rounded-full" size="lg" asChild>
            <Link href="#contacto">
              <MailIcon className="size-4" />
              Comenzar un proyecto
            </Link>
          </Button>
          <Button
            className="rounded-full"
            size="lg"
            variant="secondary"
            asChild
          >
            <Link href="#servicios">
              Conocer nuestros servicios
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export function LogosSection() {
  return (
    <section className="relative space-y-8 border-t py-16 sm:py-20">
      <Reveal>
        <h2 className="font-display text-center text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
          Empresas que confían en nosotros
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-10 overflow-hidden px-4 py-4 sm:gap-14 [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/clientes/ga.png"
            alt="GA Travel"
            className="pointer-events-none h-9 w-auto select-none object-contain opacity-90 md:h-11"
            loading="lazy"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/clientes/dls.png"
            alt="DLS"
            className="pointer-events-none h-9 w-auto select-none object-contain opacity-90 md:h-11"
            loading="lazy"
          />
        </div>
      </Reveal>
    </section>
  )
}
