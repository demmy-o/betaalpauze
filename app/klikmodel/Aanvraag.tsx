"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { leesStand, useStand, type Aanvraag as Antwoorden } from "./opslag"
import { STAP, stapAdres } from "./stappen"
import { StapBedrijf } from "./StapBedrijf"
import { StapRekening } from "./StapRekening"
import { StapPauze } from "./StapPauze"
import { StapPlan } from "./StapPlan"
import { StapJij } from "./StapJij"
import { StapCode } from "./StapCode"
import { StapControleer } from "./StapControleer"

// De verste stap waar je mag zijn: je kunt geen stap overslaan.
function verstToegestaan(a: Antwoorden) {
  if (!a.bedrijf) return STAP.bedrijf
  if (!a.bedrag || !a.kenmerk) return STAP.rekening
  if (a.pauzeMaanden === undefined) return STAP.pauze
  if (!a.termijnen) return STAP.plan
  if (!a.naam || !a.email) return STAP.jij
  if (!a.codeBevestigd) return STAP.code
  return STAP.controleer
}

// Laat de stap zien die in de adresbalk staat. Elke stap bewaart zelf zijn antwoord en roept dan onVerder aan.
export function Aanvraag() {
  const router = useRouter()
  const zoek = useSearchParams()
  const stand = useStand()

  const gevraagd = Number(zoek.get("stap") ?? "1") || 1
  const wijzigen = zoek.get("wijzig") === "1"
  const stap = stand ? Math.min(Math.max(gevraagd, 1), verstToegestaan(stand.aanvraag)) : 1

  // Probeer je een stap over te slaan, dan ga je naar de stap die nog open staat.
  useEffect(() => {
    if (stand && stap !== gevraagd) router.replace(stapAdres(stap, wijzigen))
  }, [stand, stap, gevraagd, wijzigen, router])

  if (!stand) return null

  // Naar de volgende stap. Kwam je via "Wijzig" en is alles nog compleet? Dan terug naar de controle.
  function verder() {
    const klaar = verstToegestaan(leesStand().aanvraag) === STAP.controleer
    router.push(wijzigen && klaar ? stapAdres(STAP.controleer) : stapAdres(stap + 1, wijzigen))
    window.scrollTo({ top: 0 })
  }

  // De terugknop. Bij wijzigen ga je terug naar de controle.
  const terug = wijzigen ? stapAdres(STAP.controleer) : stap > 1 ? stapAdres(stap - 1) : null
  const delen = { aanvraag: stand.aanvraag, terug, wijzigen, onVerder: verder }

  if (stap === STAP.bedrijf) return <StapBedrijf {...delen} />
  if (stap === STAP.rekening) return <StapRekening {...delen} />
  if (stap === STAP.pauze) return <StapPauze {...delen} stand={stand} />
  if (stap === STAP.plan) return <StapPlan {...delen} stand={stand} />
  if (stap === STAP.jij) return <StapJij {...delen} />
  if (stap === STAP.code) return <StapCode {...delen} />
  return <StapControleer stand={stand} />
}

// Wat elke stap meekrijgt.
export type StapDelen = {
  aanvraag: Antwoorden
  terug: string | null
  wijzigen: boolean // dan heet de knop "Terug naar je voorstel"
  onVerder: () => void
}
