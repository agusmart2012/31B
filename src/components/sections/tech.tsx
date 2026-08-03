import { Reveal } from "@/components/motion/reveal"

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "Supabase",
  "AWS",
  "Vercel",
  "OpenAI",
  "Grok",
]

export function Tech() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Tecnologías
          </p>
          <h2 className="font-display mt-3 max-w-xl text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Construimos utilizando herramientas modernas.
          </h2>
          <p className="mt-5 max-w-2xl text-zinc-400 sm:text-lg">
            Trabajamos con tecnologías líderes para garantizar rendimiento,
            seguridad y escalabilidad.
          </p>
        </Reveal>

        <ul className="mt-12 flex flex-wrap gap-3">
          {stack.map((name, i) => (
            <Reveal key={name} delay={0.04 * i}>
              <li className="chip-pop liquid-glass-nav rounded-full px-4 py-2 text-sm font-medium">
                {name}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
