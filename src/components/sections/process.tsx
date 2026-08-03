import { Reveal } from "@/components/motion/reveal"
import StackedDialogDemo from "@/components/stacked-dialog-demo"

export function Process() {
  return (
    <section id="proceso" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start gap-6 sm:items-center sm:text-center">
          <Reveal>
            <div>
              <p className="text-sm font-medium tracking-wide text-sky-300">
                Nuestro proceso
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
                Así trabajamos
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Abrí el recorrido paso a paso: del descubrimiento a la evolución
                del producto.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <StackedDialogDemo />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
