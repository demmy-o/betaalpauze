"use client"

import { useState } from "react"
import { datumLang, plusMaanden } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { Keuzekaart } from "@/components/ui/keuze"
import { Foutmelding } from "@/components/ui/foutmelding"
import { Stap, StapKnoppen } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { PAUZE_KEUZES } from "./instellingen"
import { bewaarAanvraag, type Stand } from "./opslag"
import { bedragCenten, maanden, termijnKeuzes, vandaagIn } from "./rekenen"
import { STAP } from "./stappen"
import { T } from "./teksten"

// Stap 3: de pauze. Bij elke keuze staat meteen tot welke datum je niets betaalt.
export function StapPauze({ aanvraag, terug, wijzigen, onVerder, stand }: StapDelen & { stand: Stand }) {
  const [pauze, setPauze] = useState(aanvraag.pauzeMaanden)
  const [fout, setFout] = useState<string>()
  const nu = vandaagIn(stand)
  const centen = bedragCenten(aanvraag)

  // "Geen pauze" kan alleen als het bedrag groot genoeg is voor termijnen.
  const keuzes = PAUZE_KEUZES.filter((m) => m > 0 || termijnKeuzes(centen, 0).length > 0)

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    if (pauze === undefined) {
      setFout(T.pauze.fout)
      document.getElementById(`pauze-${keuzes[0]}`)?.focus()
      return
    }
    // Past het gekozen betaalplan niet meer bij deze pauze? Dan kiest de gebruiker het opnieuw.
    const pastNog = aanvraag.termijnen !== undefined && termijnKeuzes(centen, pauze).includes(aanvraag.termijnen)
    bewaarAanvraag({ pauzeMaanden: pauze, termijnen: pastNog ? aanvraag.termijnen : undefined })
    onVerder()
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap stap={STAP.pauze} titel={T.pauze.titel} uitleg={T.pauze.uitleg(aanvraag.bedrijf!.naam)} terug={terug}>
        <fieldset className="flex flex-col gap-3" aria-describedby={fout ? "pauze-fout" : undefined}>
          <legend className="sr-only">{T.pauze.legenda}</legend>
          {keuzes.map((m) => (
            <Keuzekaart
              key={m}
              id={`pauze-${m}`}
              name="pauze"
              value={m}
              checked={pauze === m}
              onChange={() => {
                setPauze(m)
                setFout(undefined)
              }}
              titel={m === 0 ? T.pauze.geen : maanden(m)}
              uitleg={m === 0 ? T.pauze.geenUitleg : T.pauze.tot(datumLang(plusMaanden(nu, m)))}
            />
          ))}
          {fout && (
            <Foutmelding id="pauze-fout" role="alert">
              {fout}
            </Foutmelding>
          )}
        </fieldset>
        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {wijzigen ? T.controleer.knopTerug : T.pauze.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}
