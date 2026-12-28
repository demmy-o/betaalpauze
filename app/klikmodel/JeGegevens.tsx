"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { euro } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { Gegevensrij } from "./Gegevensrij"
import { wisAlles, type Zaak } from "./opslag"
import { T } from "./teksten"

// Onderaan Mijn plan: precies wat we bewaren, wanneer het vanzelf weggaat, en de knop om nu alles te wissen.
// Wissen vraagt één keer om bevestiging, op dezelfde plek (geen venster eroverheen).
export function JeGegevens({ zaak }: { zaak: Zaak }) {
  const router = useRouter()
  const [vraagt, setVraagt] = useState(false)
  const m = T.mijnPlan

  return (
    <details className="rounded-lg border border-line bg-surface font-sans">
      <summary className="flex min-h-12 cursor-pointer items-center px-5 text-base font-medium text-ink">{m.gegevensTitel}</summary>
      <div className="flex flex-col gap-4 border-t border-line px-5 py-4">
        <p className="text-sm text-ink">{m.gegevensTekst}</p>
        <dl className="flex flex-col">
          <Gegevensrij naam={m.gegevensBedrijf}>
            {zaak.bedrijf}, {zaak.bedrijfEmail}
          </Gegevensrij>
          <Gegevensrij naam={m.gegevensRekening}>{m.regel(euro(zaak.bedragCenten), zaak.kenmerk)}</Gegevensrij>
          <Gegevensrij naam={m.gegevensPlan}>{m.gegevensPlanWaarde(zaak.schema.length)}</Gegevensrij>
          <Gegevensrij naam={m.gegevensNaam}>{zaak.naam}</Gegevensrij>
          <Gegevensrij naam={m.gegevensEmail}>{zaak.email}</Gegevensrij>
        </dl>

        {vraagt ? (
          <div role="alert" className="flex flex-col gap-3 rounded-md bg-warning-tint p-4">
            <p className="text-sm text-ink">{m.stoppenVraag}</p>
            <div className="flex flex-col gap-2 md:flex-row">
              <Button
                variant="primair"
                size="middel"
                onClick={() => {
                  wisAlles()
                  router.push("/klikmodel/gewist?reden=gestopt")
                }}
              >
                {m.stoppenJa}
              </Button>
              <Button variant="secundair" size="middel" onClick={() => setVraagt(false)}>
                {m.stoppenNee}
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="tertiair" size="klein" className="-ml-4 self-start" onClick={() => setVraagt(true)}>
            {m.stoppen}
          </Button>
        )}
      </div>
    </details>
  )
}
