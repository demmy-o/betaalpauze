"use client"

import { useSyncExternalStore } from "react"

// Alles wat het klikmodel onthoudt. Er is geen backend: het staat alleen in deze browser (localStorage).

// Dit is alles wat we van een gebruiker vragen. Meer niet.
export type Aanvraag = {
  bedrijf?: { naam: string; email: string; bekend: boolean }
  bedrag?: string // zoals getypt, bijvoorbeeld "248,50"
  kenmerk?: string
  pauzeMaanden?: number // 0 is geen pauze
  termijnen?: number // 1 is in één keer
  naam?: string
  email?: string
  codeBevestigd?: boolean
}

export type Termijn = { datum: string; bedragCenten: number; betaald: boolean }

export type Reactie = "nog_niets" | "akkoord" | "afgewezen"

// Een verstuurd voorstel, zoals het op Mijn plan staat.
export type Zaak = {
  bedrijf: string
  bedrijfEmail: string
  bedragCenten: number
  kenmerk: string
  naam: string
  email: string
  pauzeMaanden: number
  verstuurdOp: string
  reactie: Reactie
  schema: Termijn[]
  klaarOp?: string // de dag waarop de laatste betaling is gemeld
}

export type Stand = {
  aanvraag: Aanvraag
  zaak?: Zaak
  ingelogd?: boolean
  dagenVooruit?: number // de demobalk kan de datum vooruit zetten
}

const SLEUTEL = "betaalpauze-klikmodel"
const LEEG = '{"aanvraag":{}}'

const luisteraars = new Set<() => void>()
let reserve = LEEG // als de browser geen opslag toestaat
let laatsteTekst: string | null = null
let laatsteWaarde: Stand = { aanvraag: {} }

function leesTekst() {
  try {
    return localStorage.getItem(SLEUTEL) ?? LEEG
  } catch {
    return reserve
  }
}

export function leesStand(): Stand {
  const tekst = leesTekst()
  if (tekst !== laatsteTekst) {
    laatsteTekst = tekst
    try {
      laatsteWaarde = { aanvraag: {}, ...JSON.parse(tekst) }
    } catch {
      laatsteWaarde = { aanvraag: {} }
    }
  }
  return laatsteWaarde
}

function abonneer(luisteraar: () => void) {
  luisteraars.add(luisteraar)
  return () => luisteraars.delete(luisteraar)
}

export function bewaarStand(nieuw: Partial<Stand>) {
  const tekst = JSON.stringify({ ...leesStand(), ...nieuw })
  reserve = tekst
  try {
    localStorage.setItem(SLEUTEL, tekst)
  } catch {
    // Geen opslag beschikbaar: we onthouden het alleen in het geheugen.
  }
  luisteraars.forEach((l) => l())
}

export function bewaarAanvraag(nieuw: Partial<Aanvraag>) {
  bewaarStand({ aanvraag: { ...leesStand().aanvraag, ...nieuw } })
}

export function bewaarZaak(nieuw: Partial<Zaak>) {
  const zaak = leesStand().zaak
  if (zaak) bewaarStand({ zaak: { ...zaak, ...nieuw } })
}

// Wist alles van de gebruiker. Ook de datum van de demobalk gaat terug naar vandaag.
export function wisAlles() {
  bewaarStand({ aanvraag: {}, zaak: undefined, ingelogd: false, dagenVooruit: 0 })
}

// Op de server is er nog geen stand (null). In de browser wel.
export function useStand(): Stand | null {
  return useSyncExternalStore(abonneer, leesStand, () => null)
}
