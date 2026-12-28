import { plusMaanden } from "@/lib/betaalplan"
import { bewaarStand, bewaarZaak, leesStand, type Reactie } from "./opslag"
import { vandaagIn } from "./rekenen"

// Wat de gebruiker op Mijn plan kan doen. In de echte versie worden dit acties op de server.

// Een betaling op betaald zetten. Is het de laatste? Dan onthouden we de dag: vanaf dan loopt de bewaartermijn.
export function meldBetaald(nummer: number) {
  const stand = leesStand()
  const zaak = stand.zaak
  if (!zaak) return
  const schema = zaak.schema.map((t, i) => (i === nummer ? { ...t, betaald: true } : t))
  const allesBetaald = schema.every((t) => t.betaald)
  bewaarZaak({ schema, klaarOp: allesBetaald ? vandaagIn(stand) : undefined })
}

// Een vergissing terugdraaien.
export function meldTochNietBetaald(nummer: number) {
  const zaak = leesStand().zaak
  if (!zaak) return
  bewaarZaak({ schema: zaak.schema.map((t, i) => (i === nummer ? { ...t, betaald: false } : t)), klaarOp: undefined })
}

// Het antwoord van het bedrijf.
export function meldReactie(reactie: Reactie) {
  bewaarZaak({ reactie })
}

// Het lukt deze keer niet: alle betalingen die nog open staan, schuiven een maand op.
export function schuifMaandOp() {
  const zaak = leesStand().zaak
  if (!zaak) return
  bewaarZaak({ schema: zaak.schema.map((t) => (t.betaald ? t : { ...t, datum: plusMaanden(t.datum, 1) })) })
}

// Na "niet akkoord": een nieuw voorstel maken met dezelfde rekening. Alleen de pauze en het plan kies je opnieuw.
export function beginNieuwVoorstel() {
  const zaak = leesStand().zaak
  if (!zaak) return
  bewaarStand({
    aanvraag: {
      bedrijf: { naam: zaak.bedrijf, email: zaak.bedrijfEmail, bekend: true },
      bedrag: (zaak.bedragCenten / 100).toFixed(2).replace(".", ","),
      kenmerk: zaak.kenmerk,
      naam: zaak.naam,
      email: zaak.email,
      codeBevestigd: true,
    },
  })
}
