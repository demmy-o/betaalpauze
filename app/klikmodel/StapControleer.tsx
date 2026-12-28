"use client"

import { useRouter } from "next/navigation"
import { datumLang, euro } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { Stap, StapKnoppen } from "../aanvragen/onderdelen"
import { maakBrief } from "./brief"
import { Gegevensrij } from "./Gegevensrij"
import { bewaarStand, type Stand } from "./opslag"
import { bedragCenten, maakPlan, maanden, planInWoorden, vandaagIn } from "./rekenen"
import { STAP, stapAdres } from "./stappen"
import { T } from "./teksten"

// Stap 7: alles op een rij, met bij elke regel een link om het aan te passen.
// Pas na de knop "Voorstel versturen" gaat er iets naar het bedrijf.
export function StapControleer({ stand }: { stand: Stand }) {
  const router = useRouter()
  const a = stand.aanvraag
  const nu = vandaagIn(stand)
  const centen = bedragCenten(a)
  const bedrijf = a.bedrijf!
  const plan = maakPlan(centen, a.pauzeMaanden!, a.termijnen!, nu)
  const brief = maakBrief({ naam: a.naam!, email: a.email!, bedrijf: bedrijf.naam, kenmerk: a.kenmerk!, plan, datum: nu })
  const c = T.controleer

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    // In de echte versie: brief versturen en de zaak opslaan. Hier bewaren we de zaak in de browser.
    // De antwoorden van de aanvraag wist het scherm "verstuurd" (Verstuurd.tsx).
    bewaarStand({
      ingelogd: true,
      zaak: {
        bedrijf: bedrijf.naam,
        bedrijfEmail: bedrijf.email,
        bedragCenten: centen,
        kenmerk: a.kenmerk!,
        naam: a.naam!,
        email: a.email!,
        pauzeMaanden: a.pauzeMaanden!,
        verstuurdOp: nu,
        reactie: "nog_niets",
        schema: plan.termijnen.map((t) => ({ datum: t.vervaldatum, bedragCenten: t.bedragCenten, betaald: false })),
      },
    })
    router.push("/klikmodel/verstuurd")
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap stap={STAP.controleer} titel={c.titel} uitleg={c.uitleg(bedrijf.naam)} terug={stapAdres(STAP.jij)}>
        <Kaart>
          <dl className="flex flex-col">
            <Gegevensrij naam={c.aan} wijzig={stapAdres(STAP.bedrijf, true)} wijzigTekst={c.wijzig} wijzigLabel={c.wijzigLabel(c.aan)}>
              {bedrijf.naam}
              <span className="block text-sm text-muted-foreground">{bedrijf.email}</span>
            </Gegevensrij>
            <Gegevensrij
              naam={c.rekening}
              wijzig={stapAdres(STAP.rekening, true)}
              wijzigTekst={c.wijzig}
              wijzigLabel={c.wijzigLabel(c.rekening)}
            >
              {euro(centen)}
              <span className="block text-sm text-muted-foreground">{c.kenmerk(a.kenmerk!)}</span>
            </Gegevensrij>
            <Gegevensrij naam={c.pauze} wijzig={stapAdres(STAP.pauze, true)} wijzigTekst={c.wijzig} wijzigLabel={c.wijzigLabel(c.pauze)}>
              {plan.pauzeTot ? c.pauzeTot(maanden(a.pauzeMaanden!), datumLang(plan.pauzeTot)) : c.geenPauze}
            </Gegevensrij>
            <Gegevensrij
              naam={plan.pauzeTot ? c.betalen : c.betalenZonderPauze}
              wijzig={stapAdres(STAP.plan, true)}
              wijzigTekst={c.wijzig}
              wijzigLabel={c.wijzigLabel(c.betalenZonderPauze)}
            >
              {planInWoorden(plan)}
            </Gegevensrij>
            <Gegevensrij naam={c.van} wijzig={stapAdres(STAP.jij, true)} wijzigTekst={c.wijzig} wijzigLabel={c.wijzigLabel(c.van)}>
              {a.naam}
              <span className="block text-sm text-muted-foreground">{a.email}</span>
            </Gegevensrij>
          </dl>
        </Kaart>

        <details className="rounded-lg border border-line bg-surface font-sans">
          <summary className="flex min-h-12 cursor-pointer items-center px-5 text-base font-medium text-ink">{c.brief}</summary>
          <div className="flex flex-col gap-3 border-t border-line px-5 py-4 text-sm text-ink">
            <p className="font-medium">{brief.onderwerp}</p>
            {brief.alineas.map((alinea, i) =>
              typeof alinea === "string" ? (
                <p key={i}>{alinea}</p>
              ) : (
                <ul key={i} className="tabular flex list-disc flex-col gap-1 pl-5">
                  {alinea.map((regel) => (
                    <li key={regel}>{regel}</li>
                  ))}
                </ul>
              )
            )}
          </div>
        </details>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>{c.afspraak(bedrijf.naam)}</p>
          <p>{c.bewaren}</p>
        </div>

        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {c.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}
