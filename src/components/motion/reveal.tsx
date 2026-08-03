"use client"

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  /** Delay in seconds once visible */
  delay?: number
  /** Extra offset for intersection (px) */
  y?: number
  /** once: animate only first time (default true) */
  once?: boolean
}

/**
 * Scroll reveal — safe for SSR:
 * - Server / first paint: content is visible
 * - After mount (if not reduced motion): hides until in view, then animates in
 */
export function Reveal({
  children,
  className,
  delay = 0,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!mounted) return
    if (reduceMotion) {
      setVisible(true)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted, reduceMotion, once])

  const style: CSSProperties | undefined =
    visible && delay > 0
      ? { transitionDelay: `${Math.round(delay * 1000)}ms` }
      : undefined

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "will-change-[opacity,transform]",
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        mounted && !visible && !reduceMotion && "translate-y-8 opacity-0",
        (visible || reduceMotion || !mounted) && "translate-y-0 opacity-100",
        className
      )}
    >
      {children}
    </div>
  )
}
