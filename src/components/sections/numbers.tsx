"use client"

import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/motion/reveal"

const stats = [
  {
    type: "percent" as const,
    target: 100,
    suffix: "%",
    label: "Soluciones personalizadas.",
  },
  {
    type: "ratio" as const,
    hours: 24,
    days: 7,
    label: "Automatización continua.",
  },
  {
    type: "text" as const,
    value: "Escalable",
    label: "Preparado para cualquier etapa de tu empresa.",
  },
  {
    type: "text" as const,
    value: "Alto rendimiento",
    label: "Software optimizado desde el primer día.",
  },
]

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function useInView(threshold = 0.35) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

function AnimatedPercent({
  target,
  suffix,
  active,
}: {
  target: number
  suffix: string
  active: boolean
}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    const duration = 1600
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(Math.round(easeOutCubic(t) * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}

function AnimatedRatio({
  hours,
  days,
  active,
}: {
  hours: number
  days: number
  active: boolean
}) {
  const [h, setH] = useState(0)
  const [d, setD] = useState(0)

  useEffect(() => {
    if (!active) return

    const duration = 1600
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const e = easeOutCubic(t)
      setH(Math.round(e * hours))
      setD(Math.max(1, Math.round(e * days)))
      if (t < 1) frame = requestAnimationFrame(tick)
      else {
        setH(hours)
        setD(days)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, hours, days])

  return (
    <span className="tabular-nums">
      {h}/{d}
    </span>
  )
}

/** Escribe el título y después la descripción, letra por letra. */
function TypewriterStat({
  value,
  label,
  active,
  startDelay = 0,
}: {
  value: string
  label: string
  active: boolean
  startDelay?: number
}) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [phase, setPhase] = useState<"idle" | "title" | "label" | "done">(
    "idle"
  )
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (!active) return

    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = setTimeout(resolve, ms)
        timers.push(id)
      })

    const run = async () => {
      await wait(startDelay)
      if (cancelled) return

      setPhase("title")
      for (let i = 1; i <= value.length; i++) {
        if (cancelled) return
        setTitle(value.slice(0, i))
        await wait(55)
      }

      await wait(280)
      if (cancelled) return

      setPhase("label")
      for (let i = 1; i <= label.length; i++) {
        if (cancelled) return
        setDesc(label.slice(0, i))
        await wait(28)
      }

      if (cancelled) return
      setPhase("done")
    }

    void run()

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [active, value, label, startDelay])

  // Cursor blink
  useEffect(() => {
    if (phase === "done" || phase === "idle") {
      if (phase === "done") {
        const t = setTimeout(() => setShowCursor(false), 600)
        return () => clearTimeout(t)
      }
      return
    }
    const id = setInterval(() => setShowCursor((v) => !v), 450)
    return () => clearInterval(id)
  }, [phase])

  const cursor =
    showCursor && phase !== "idle" && phase !== "done" ? (
      <span
        className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-sky-300 align-middle"
        aria-hidden="true"
      />
    ) : null

  return (
    <>
      <p className="min-h-[2.5rem] text-2xl font-semibold tracking-tight text-white sm:min-h-[2.75rem] sm:text-3xl">
        {title}
        {phase === "title" && cursor}
        <span className="sr-only">{value}</span>
      </p>
      <p className="mt-4 min-h-[2.5rem] text-sm text-zinc-400">
        {desc}
        {phase === "label" && cursor}
        <span className="sr-only">{label}</span>
      </p>
    </>
  )
}

export function Numbers() {
  const { ref, inView } = useInView(0.3)

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-sky-300">
            Números
          </p>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
            Diseñado para crecer.
          </h2>
        </Reveal>

        <div
          ref={ref}
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.04 * i} className="bg-background">
              <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                {stat.type === "text" ? (
                  <TypewriterStat
                    value={stat.value}
                    label={stat.label}
                    active={inView}
                    startDelay={400 + i * 200}
                  />
                ) : (
                  <>
                    <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {stat.type === "percent" && (
                        <AnimatedPercent
                          target={stat.target}
                          suffix={stat.suffix}
                          active={inView}
                        />
                      )}
                      {stat.type === "ratio" && (
                        <AnimatedRatio
                          hours={stat.hours}
                          days={stat.days}
                          active={inView}
                        />
                      )}
                    </p>
                    <p className="mt-4 text-sm text-zinc-400">{stat.label}</p>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
