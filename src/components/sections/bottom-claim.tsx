import Image from "next/image"

export function BottomClaim() {
  return (
    <section
      aria-label="Tu próxima ventaja competitiva empieza hoy."
      className="relative w-full overflow-hidden border-t border-white/10 py-12 sm:py-16 md:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.08),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="bottom-claim-fade relative mx-auto w-full max-w-[100vw] px-0">
        <div className="relative w-full">
          <Image
            src="/ventaja-competitiva.png"
            alt="Tu próxima ventaja competitiva empieza hoy."
            width={1920}
            height={400}
            className="h-auto w-full object-contain object-center"
            priority
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  )
}
