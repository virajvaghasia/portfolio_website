import type { CaseStudy } from "@/content/work/types"

export function DemoFigure({ figure }: { figure: NonNullable<CaseStudy["figure"]> }) {
  return (
    <picture className="demo-figure">
      <source media="(prefers-reduced-motion: reduce)" srcSet={figure.still} />
      <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" />
    </picture>
  )
}
