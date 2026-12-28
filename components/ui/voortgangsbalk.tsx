import { cn } from "@/lib/utils"

// Betaalpauze: een balk die laat zien hoeveel er al gedaan is, bijvoorbeeld hoeveel je al betaald hebt.
// De balk vult zich groen. Zet er altijd een tekst bij die hetzelfde zegt in woorden (label).
function Voortgangsbalk({
  deel,
  label,
  className,
}: {
  deel: number // 0 tot 1
  label: string // bijvoorbeeld "€ 82,83 van € 248,50 betaald"
  className?: string
}) {
  const procent = Math.round(Math.min(Math.max(deel, 0), 1) * 100)
  return (
    <div data-slot="voortgangsbalk" className={cn("flex flex-col gap-2", className)}>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={procent}
        aria-label={label}
        className="h-2 overflow-hidden rounded-full bg-canvas-donker"
      >
        <div
          className="h-full rounded-full bg-groen transition-[width] duration-[400ms] ease-in-out"
          style={{ width: `${procent}%` }}
        />
      </div>
      <p className="tabular font-sans text-sm text-ink">{label}</p>
    </div>
  )
}

export { Voortgangsbalk }
