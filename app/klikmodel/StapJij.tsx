"use client"

import { Button } from "@/components/ui/button"
import { Veldengroep } from "@/components/ui/veldengroep"
import { FoutSamenvatting, Stap, StapKnoppen, Veld, useStapFormulier } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { bewaarAanvraag } from "./opslag"
import { jijRegels } from "./regels"
import { STAP } from "./stappen"
import { T } from "./teksten"

// Stap 5: wie je bent. Alleen je naam en je e-mailadres. Geen adres, geen geboortedatum, geen telefoon.
export function StapJij({ aanvraag, terug, wijzigen, onVerder }: StapDelen) {
  const formulier = useStapFormulier(jijRegels, { naam: aanvraag.naam ?? "", email: aanvraag.email ?? "" })
  const zelfdeAdres = formulier.waarden.email.trim() === aanvraag.email && aanvraag.codeBevestigd

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    const goed = formulier.controleerAlles()
    if (!goed) return
    // Een ander e-mailadres moet opnieuw bevestigd worden met een code.
    bewaarAanvraag({ ...goed, codeBevestigd: goed.email === aanvraag.email ? aanvraag.codeBevestigd : false })
    onVerder()
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap stap={STAP.jij} titel={T.jij.titel} uitleg={T.jij.uitleg(aanvraag.bedrijf!.naam)} terug={terug}>
        <FoutSamenvatting fouten={formulier.samenvatting} />
        <Veldengroep>
          <Veld
            id="naam"
            label={T.jij.naamLabel}
            voorbeeld={T.jij.naamVoorbeeld}
            autoComplete="name"
            autoFocus
            waarde={formulier.waarden.naam}
            fout={formulier.fouten.naam}
            onWaarde={(w) => formulier.zet("naam", w)}
            onVerlaten={() => formulier.verlaten("naam")}
          />
          <Veld
            id="email"
            label={T.jij.emailLabel}
            voorbeeld={T.jij.emailVoorbeeld}
            type="email"
            inputMode="email"
            autoComplete="email"
            waarde={formulier.waarden.email}
            fout={formulier.fouten.email}
            onWaarde={(w) => formulier.zet("email", w)}
            onVerlaten={() => formulier.verlaten("email")}
          />
        </Veldengroep>
        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {wijzigen && zelfdeAdres ? T.controleer.knopTerug : T.jij.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}
