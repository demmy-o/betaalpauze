"use client"

import { Button } from "@/components/ui/button"
import { Veldengroep } from "@/components/ui/veldengroep"
import { FoutSamenvatting, Stap, StapKnoppen, Veld, useStapFormulier } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { bewaarAanvraag } from "./opslag"
import { naarCenten } from "../aanvragen/schema"
import { rekeningRegels } from "./regels"
import { termijnKeuzes } from "./rekenen"
import { STAP } from "./stappen"
import { T } from "./teksten"

// Stap 2: de rekening. Alleen het bedrag en het kenmerk. Geen datum, geen klantnummer.
export function StapRekening({ aanvraag, terug, wijzigen, onVerder }: StapDelen) {
  const formulier = useStapFormulier(rekeningRegels, {
    bedrag: aanvraag.bedrag ?? "",
    kenmerk: aanvraag.kenmerk ?? "",
  })

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    const goed = formulier.controleerAlles()
    if (!goed) return
    // Past het gekozen aantal termijnen niet meer bij het nieuwe bedrag? Dan kiest de gebruiker opnieuw.
    const pastNog =
      aanvraag.termijnen !== undefined &&
      termijnKeuzes(naarCenten(goed.bedrag), aanvraag.pauzeMaanden ?? 0).includes(aanvraag.termijnen)
    bewaarAanvraag({ ...goed, termijnen: pastNog ? aanvraag.termijnen : undefined })
    onVerder()
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap
        stap={STAP.rekening}
        titel={T.rekening.titel}
        uitleg={T.rekening.uitleg(aanvraag.bedrijf!.naam)}
        terug={terug}
      >
        <FoutSamenvatting fouten={formulier.samenvatting} />
        <Veldengroep>
          <Veld
            id="bedrag"
            label={T.rekening.bedragLabel}
            voorbeeld={T.rekening.bedragVoorbeeld}
            inputMode="decimal"
            autoComplete="off"
            autoFocus
            waarde={formulier.waarden.bedrag}
            fout={formulier.fouten.bedrag}
            onWaarde={(w) => formulier.zet("bedrag", w)}
            onVerlaten={() => formulier.verlaten("bedrag")}
          />
          <Veld
            id="kenmerk"
            label={T.rekening.kenmerkLabel}
            voorbeeld={T.rekening.kenmerkVoorbeeld}
            autoComplete="off"
            waarde={formulier.waarden.kenmerk}
            fout={formulier.fouten.kenmerk}
            onWaarde={(w) => formulier.zet("kenmerk", w)}
            onVerlaten={() => formulier.verlaten("kenmerk")}
          />
        </Veldengroep>
        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {wijzigen ? T.controleer.knopTerug : T.rekening.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}
