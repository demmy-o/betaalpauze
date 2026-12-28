"use client"

import { Button } from "@/components/ui/button"
import { meldReactie } from "./acties"
import type { Zaak } from "./opslag"
import { T } from "./teksten"

// Het antwoord van het bedrijf komt in de mailbox van de gebruiker, niet bij ons.
// Daarom vragen we het hier. Een vergissing kun je terugdraaien.
export function Reactievraag({ zaak }: { zaak: Zaak }) {
  const m = T.mijnPlan

  if (zaak.reactie === "nog_niets") {
    return (
      <section className="flex flex-col gap-3 font-sans">
        <h2 className="text-base font-medium text-ink">{m.reactieVraag(zaak.bedrijf)}</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="secundair" size="middel" onClick={() => meldReactie("akkoord")}>
            {m.reactieAkkoord}
          </Button>
          <Button variant="secundair" size="middel" onClick={() => meldReactie("afgewezen")}>
            {m.reactieAfgewezen}
          </Button>
        </div>
      </section>
    )
  }

  return (
    <p className="flex flex-wrap items-center gap-x-2 font-sans text-sm text-muted-foreground" aria-live="polite">
      {zaak.reactie === "akkoord" && m.akkoordMelding}
      <Button variant="tertiair" size="klein" className="-ml-4" onClick={() => meldReactie("nog_niets")}>
        {m.reactieTerug}
      </Button>
    </p>
  )
}
