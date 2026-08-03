import { Reveal } from "@/components/motion/reveal"

const quotes = [
  {
    text: "31B transformó completamente la forma en que gestionamos nuestras reservas y atención al cliente.",
    author: "Valentina Rocha",
    role: "Fundadora",
    company: "Casa Bruma",
  },
  {
    text: "El desarrollo fue rápido, profesional y el resultado superó nuestras expectativas.",
    author: "Martín Delgado",
    role: "Director de Operaciones",
    company: "Clínica Norte Salud",
  },
  {
    text: "Ahora nuestro equipo dedica menos tiempo a tareas repetitivas y más tiempo a hacer crecer el negocio.",
    author: "Sofía Álvarez",
    role: "Gerente Comercial",
    company: "Atlas Logística",
  },
]

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Testimonios
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Lo que dicen nuestros clientes.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <blockquote className="card-lift flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-card/40 p-7 sm:p-8">
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  “{q.text}”
                </p>
                <footer className="mt-6">
                  <p className="text-sm font-medium text-white">{q.author}</p>
                  <p className="mt-0.5 text-sm text-zinc-400">
                    {q.role} · {q.company}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
