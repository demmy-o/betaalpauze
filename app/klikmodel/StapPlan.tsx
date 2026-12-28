"use client"

import { useState } from "react"
import { datumLang, euro } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { Keuzekaart } from "@/components/ui/keuze"
import { Kaart } from "@/components/ui/kaart"
import { Foutmelding } from "@/components/ui/foutmelding"
import { Stap, StapKnoppen } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { bewaarAanvraag, type Stand } from "./opslag"
import { bedragCenten, maakPlan, termijnKeuzes, vandaagIn } from "./rekenen"
import { STAP } from "./stappen"
import { T } from "./teksten"

// Stap 4: het betaalplan. Elke keuze laat meteen zien wat je per maand betaalt en wanneer je klaar bent.
// Onder de keuzes staat het hele schema, met exacte data en bedragen.
export function StapPlan({ aanvraag, terug, wijzigen, onVerder, stand }: StapDelen & { stand: Stand }) {
  const [termijnen, setTermijnen] = useState(aanvraag.termijnen)
  const [fout, setFout] = useState<string>()

  const nu = vandaagIn(stand)
  const centen = bedragCenten(aanvraag)
  const pauze = aanvraag.pauzeMaanden!
  const keuzes = termijnKeuzes(centen, pauze)
  const plan = termijnen ? maakPlan(centen, pauze, termijnen, nu) : null

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    if (!termijnen) {
      setFout(T.plan.fout)
      document.getElementById(`plan-${keuzes[0]}`)?.focus()
      return
    }
    bewaarAanvraag({ termijnen })
    onVerder()
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap
        stap={STAP.plan}
        titel={pauze > 0 ? T.plan.titelNaPauze : T.plan.titelZonderPauze}
        uitleg={T.plan.uitleg(euro(centen))}
        terug={terug}
      >
        <fieldset className="flex flex-col gap-3" aria-describedby={fout ? "plan-fout" : undefined}>
          <legend className="sr-only">{T.plan.legenda}</legend>
          {keuzes.map((n) => {
            const p = maakPlan(centen, pauze, n, nu)
            return (
              <Keuzekaart
                key={n}
                id={`plan-${n}`}
                name="plan"
                value={n}
                checked={termijnen === n}
                onChange={() => {
                  setTermijnen(n)
                  setFout(undefined)
                }}
                titel={n === 1 ? T.plan.inEenKeer : T.plan.termijnen(n)}
                uitleg={
                  n === 1
                    ? T.plan.inEenKeerUitleg(euro(centen), datumLang(p.einddatum))
                    : T.plan.termijnenUitleg(euro(p.termijnen[0].bedragCenten), datumLang(p.einddatum))
                }
              />
            )
          })}
          {fout && (
            <Foutmelding id="plan-fout" role="alert">
              {fout}
            </Foutmelding>
          )}
        </fieldset>

        {plan && (
          <Kaart aria-live="polite">
            <h2 className="text-h3 text-ink">{T.plan.schemaTitel}</h2>
            {plan.pauzeTot && <p className="text-base text-ink">{T.plan.pauzeRegel(datumLang(plan.pauzeTot))}</p>}
            <ul className="flex flex-col gap-1 border-t border-line pt-4 font-sans">
              {plan.termijnen.map((t) => (
                <li key={t.volgnummer} className="tabular flex justify-between gap-4 text-sm text-ink">
                  <span>{datumLang(t.vervaldatum)}</span>
                  <span>{euro(t.bedragCenten)}</span>
                </li>
              ))}
              <li className="tabular mt-2 flex justify-between gap-4 border-t border-line pt-3 text-sm font-medium text-ink">
                <span>{T.plan.totaal}</span>
                <span>{euro(plan.totaalCenten)}</span>
              </li>
            </ul>
          </Kaart>
        )}

        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {wijzigen ? T.controleer.knopTerug : T.plan.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}
