"use client"

import { CircleCheckIcon, CircleIcon, CirclePauseIcon } from "lucide-react"
import { datumLang, euro, plusMaanden } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { meldTochNietBetaald } from "./acties"
import type { Zaak } from "./opslag"
import type { Moment } from "./rekenen"
import { T } from "./teksten"

// Het betaalschema: eerst de pauze (als die er is), dan elke betaling met datum, bedrag en stand.
// Alleen bij de laatst betaalde regel staat "Toch niet betaald", om een vergissing terug te draaien.
export function Betaalschema({ zaak, moment }: { zaak: Zaak; moment: Moment }) {
  const m = T.mijnPlan
  const laatstBetaald = zaak.schema.findLastIndex((t) => t.betaald)
  const nuBetalen = moment.soort === "betalen" ? moment.volgende : -1
  const metPauze = zaak.pauzeMaanden > 0

  return (
    <ol className="flex flex-col divide-y divide-line rounded-lg border border-line bg-surface font-sans">
      {metPauze && (
        <li className="flex items-center gap-3 px-4 py-3 text-sm text-ink">
          <CirclePauseIcon aria-hidden className="size-5 shrink-0 text-leisteen" />
          {m.pauzeTot(datumLang(plusMaanden(zaak.verstuurdOp, zaak.pauzeMaanden)))}
        </li>
      )}
      {zaak.schema.map((t, i) => (
        <li key={i} className="flex items-center gap-3 px-4 py-3">
          {t.betaald ? (
            <CircleCheckIcon aria-hidden className="size-5 shrink-0 text-groen" />
          ) : (
            <CircleIcon aria-hidden className="size-5 shrink-0 text-line-strong" />
          )}
          <span className="tabular flex min-w-0 flex-1 flex-col">
            <span className="text-base text-ink">{datumLang(t.datum)}</span>
            <span className="text-sm text-muted-foreground">
              {t.betaald ? m.betaald : i === nuBetalen ? m.nuBetalen : m.nogTeBetalen}
            </span>
            {t.betaald && i === laatstBetaald && (
              <Button variant="tertiair" size="klein" className="-ml-4 self-start" onClick={() => meldTochNietBetaald(i)}>
                {m.tochNiet}
              </Button>
            )}
          </span>
          <span className="tabular text-base whitespace-nowrap text-ink">{euro(t.bedragCenten)}</span>
        </li>
      ))}
    </ol>
  )
}
