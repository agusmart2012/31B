"use client"

import type { SVGProps } from "react"
import { X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DialogStack,
  DialogStackBody,
  DialogStackClose,
  DialogStackContent,
  DialogStackFooter,
  DialogStackHeader,
  DialogStackNext,
  DialogStackOverlay,
  DialogStackPrevious,
  DialogStackTrigger,
} from "@/components/ui/stacked-dialog"

const Icons = {
  arrow: (props: SVGProps<SVGSVGElement>) => (
    <svg
      width="8"
      height="10"
      viewBox="0 0 8 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6.98298 6.19679C7.90428 5.66488 7.90428 4.33509 6.98298 3.80318L1.00704 0.352971C0.516375 0.0696831 -0.00492265 0.671685 0.345598 1.11682V1.11682C2.13943 3.39485 2.13943 6.60512 0.345598 8.88315V8.88315C-0.00492251 9.32828 0.516376 9.93029 1.00704 9.647L6.98298 6.19679Z"
        fill="currentColor"
      />
    </svg>
  ),
}

/** Contenido de la sección "Así trabajamos" */
const items = [
  {
    step: "Así trabajamos",
    title: "Así trabajamos",
    description: "Nuestro proceso",
    content:
      "Un camino simple, sin teatro de agencia. Transparencia, foco y entregas que se pueden usar. Recorré cada etapa del proceso 31B.",
  },
  {
    step: "01",
    title: "Descubrimiento",
    description: "Paso 1 de 5",
    content:
      "Analizamos tu empresa, entendemos tus necesidades y detectamos oportunidades de mejora.",
  },
  {
    step: "02",
    title: "Diseño",
    description: "Paso 2 de 5",
    content:
      "Diseñamos una solución enfocada en resolver el problema de la forma más eficiente posible.",
  },
  {
    step: "03",
    title: "Desarrollo",
    description: "Paso 3 de 5",
    content:
      "Construimos el software utilizando tecnologías modernas y buenas prácticas de desarrollo.",
  },
  {
    step: "04",
    title: "Lanzamiento",
    description: "Paso 4 de 5",
    content:
      "Implementamos la solución, realizamos pruebas y acompañamos la puesta en producción.",
  },
  {
    step: "05",
    title: "Evolución",
    description: "Paso 5 de 5",
    content:
      "Seguimos mejorando el producto con nuevas funciones y soporte continuo.",
  },
]

export default function StackedDialogDemo() {
  return (
    <div className="flex flex-col items-start gap-4 sm:items-center sm:text-center">
      <DialogStack>
        <DialogStackTrigger className="font-display liquid-glass h-12 rounded-full px-6 text-base font-medium text-white hover:bg-white/10 sm:text-lg">
          Así trabajamos
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            className="ml-2 fill-white"
            aria-hidden="true"
          >
            <path d="M11.589 3a.75.75 0 0 0-1.5 0v1.978a.75.75 0 0 0 1.5 0zM5.983 4.945A.75.75 0 0 0 4.917 6l1.47 1.483A.75.75 0 1 0 7.452 6.43zM16.761 6a.75.75 0 0 0-1.065-1.055l-1.47 1.484a.75.75 0 1 0 1.065 1.055zM11.8 10.096c-1.025-.404-1.994.617-1.61 1.61l3.581 9.25c.41 1.058 1.901 1.059 2.311 0l1.374-3.543l3.508-1.385c1.048-.414 1.048-1.903 0-2.317zm-6.84.067H3a.75.75 0 0 0 0 1.5h1.96a.75.75 0 0 0 0-1.5m2.492 5.234a.75.75 0 0 0-1.065-1.056l-1.47 1.484a.75.75 0 1 0 1.066 1.056z" />
          </svg>
        </DialogStackTrigger>

        <DialogStackOverlay className="backdrop-blur-[2px]" />

        <DialogStackBody>
          {items.map((item, index) => (
            <DialogStackContent key={index}>
              <div className="relative">
                <DialogStackClose className="absolute -right-1 -top-1 z-20 size-9 border border-white/15 bg-white/10 text-white hover:bg-white/20">
                  <X className="size-4" />
                </DialogStackClose>

                <DialogStackHeader className="mt-2 flex flex-row items-center gap-3 pr-10 text-left">
                  <Avatar className="size-11 border border-white/10">
                    <AvatarImage src="/31.png" alt="31B" />
                    <AvatarFallback className="bg-zinc-800 text-xs text-white">
                      31B
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-widest text-sky-300">
                      {item.step}
                    </p>
                    <h2 className="font-display mt-1 text-xl font-medium leading-tight tracking-tight text-white sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </DialogStackHeader>

                <div className="mt-4 min-h-[72px] text-left text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {item.content}
                </div>

                <DialogStackFooter className="justify-between gap-2">
                  <DialogStackPrevious className="flex gap-2 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                    <Icons.arrow className="rotate-180" />
                    Anterior
                  </DialogStackPrevious>
                  <div className="flex items-center gap-2">
                    <DialogStackNext className="flex gap-2 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                      Siguiente
                      <Icons.arrow />
                    </DialogStackNext>
                    <DialogStackClose className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-white hover:bg-white/20">
                      Cerrar
                    </DialogStackClose>
                  </div>
                </DialogStackFooter>
              </div>
            </DialogStackContent>
          ))}
        </DialogStackBody>
      </DialogStack>
    </div>
  )
}
