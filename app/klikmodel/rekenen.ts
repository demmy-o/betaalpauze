import { datumLang, euro, plusDagen, rekenPlan, vandaag, type Plan } from "@/lib/betaalplan"
import { naarCenten } from "../aanvragen/schema"
import { HERINNERING_DAGEN, KLEINSTE_TERMIJN_CENTEN, TERMIJN_KEUZES, WIS_NA_DAGEN } from "./instellingen"
import type { Aanvraag, Stand, Zaak } from "./opslag"

// De rekenregels zelf staan in lib/betaalplan.ts (dezelfde als in de echte bètaversie).
// Hier vertalen we de twee keuzes van het klikmodel (pauze en aantal termijnen) naar zo'n plan.

// De datum van "vandaag" in het klikmodel. De demobalk kan hem vooruit zetten.
export function vandaagIn(stand: Stand) {
  return plusDagen(vandaag(), stand.dagenVooruit ?? 0)
}

export function bedragCenten(aanvraag: Aanvraag) {
  return aanvraag.bedrag ? naarCenten(aanvraag.bedrag) : 0
}

// pauze 0 + termijnen: alleen termijnen. pauze + 1 termijn: alleen een pauze. Anders allebei.
export function maakPlan(centen: number, pauzeMaanden: number, termijnen: number, startdatum: string): Plan {
  const soort = pauzeMaanden === 0 ? "termijnen" : termijnen === 1 ? "pauze" : "pauze_en_termijnen"
  return rekenPlan({
    soort,
    bedragCenten: centen,
    startdatum,
    pauzeMaanden: pauzeMaanden === 0 ? undefined : pauzeMaanden,
    aantalTermijnen: termijnen === 1 ? undefined : termijnen,
  })
}

// Welke keuzes voor het aantal termijnen laten we zien?
// Zonder pauze kun je niet "in één keer" kiezen: dan is er geen voorstel.
// Een termijn mag niet kleiner zijn dan het kleinste bedrag.
export function termijnKeuzes(centen: number, pauzeMaanden: number) {
  return TERMIJN_KEUZES.filter((n) => {
    if (n === 1) return pauzeMaanden > 0
    return Math.floor(centen / n) >= KLEINSTE_TERMIJN_CENTEN
  })
}

// Is de aanvraag compleet genoeg om te controleren en te versturen?
export function aanvraagCompleet(a: Aanvraag) {
  return Boolean(
    a.bedrijf && a.bedrag && a.kenmerk && a.pauzeMaanden !== undefined && a.termijnen && a.naam && a.email && a.codeBevestigd
  )
}

// "1 maand", "2 maanden"
export function maanden(n: number) {
  return n === 1 ? "1 maand" : `${n} maanden`
}

// Het plan in één zin, voor de samenvatting.
export function planInWoorden(plan: Plan) {
  const aantal = plan.termijnen.length
  if (aantal === 1) return `${euro(plan.totaalCenten)} in één keer, op ${datumLang(plan.einddatum)}`
  return `${aantal} termijnen van ${euro(plan.termijnen[0].bedragCenten)}, klaar op ${datumLang(plan.einddatum)}`
}

// Wat staat er bovenaan Mijn plan? Eén ding tegelijk.
export type Moment =
  | { soort: "afgewezen" }
  | { soort: "klaar"; wisOp: string }
  | { soort: "wachten"; reactieVoor: string; volgende: number } // wacht op antwoord, nog niets te betalen
  | { soort: "rust"; volgende: number } // niets te doen tot de volgende betaling
  | { soort: "betalen"; volgende: number; teLaat: boolean } // er staat een betaling open

export function momentVan(zaak: Zaak, nu: string, reactieDagen: number): Moment {
  if (zaak.reactie === "afgewezen") return { soort: "afgewezen" }

  const volgende = zaak.schema.findIndex((t) => !t.betaald)
  if (volgende === -1) return { soort: "klaar", wisOp: plusDagen(zaak.klaarOp ?? nu, WIS_NA_DAGEN) }

  const termijn = zaak.schema[volgende]
  if (nu >= plusDagen(termijn.datum, -HERINNERING_DAGEN)) {
    return { soort: "betalen", volgende, teLaat: nu > termijn.datum }
  }
  if (zaak.reactie === "nog_niets") {
    return { soort: "wachten", reactieVoor: plusDagen(zaak.verstuurdOp, reactieDagen), volgende }
  }
  return { soort: "rust", volgende }
}

export function betaaldCenten(zaak: Zaak) {
  return zaak.schema.filter((t) => t.betaald).reduce((som, t) => som + t.bedragCenten, 0)
}
