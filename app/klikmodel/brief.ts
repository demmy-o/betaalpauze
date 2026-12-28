import { datumLang, euro, plusDagen, type Plan } from "@/lib/betaalplan"
import { REACTIE_DAGEN } from "./instellingen"
import { maanden } from "./rekenen"

// De brief aan het bedrijf, als alinea's. De zinnen komen uit de brief van de huidige bètaversie (lib/brief.ts).
// Anders dan daar: geen adres, geen factuurdatum en geen klantnummer, want die vragen we niet meer.
// Laat de tekst nakijken voordat hij in de echte versie komt.
export function maakBrief(g: {
  naam: string
  email: string
  bedrijf: string
  kenmerk: string
  plan: Plan
  datum: string
}): { onderwerp: string; alineas: (string | string[])[] } {
  const { plan } = g
  const totaal = euro(plan.totaalCenten)
  const aantal = plan.termijnen.length
  const lijst = plan.termijnen.map((t) => `${datumLang(t.vervaldatum)}: ${euro(t.bedragCenten)}`)

  const voorstel: (string | string[])[] =
    plan.soort === "pauze"
      ? [
          `Ik vraag u om een betaalpauze van ${maanden(plan.pauzeMaanden!)}. ` +
            `Op ${datumLang(plan.einddatum)} betaal ik het volledige bedrag van ${totaal} in één keer.`,
        ]
      : [
          plan.soort === "pauze_en_termijnen"
            ? `De komende ${maanden(plan.pauzeMaanden!)} betaal ik niets. Vanaf ${datumLang(plan.pauzeTot!)} betaal ik het bedrag van ${totaal} in ${aantal} maandelijkse termijnen:`
            : `Ik betaal het bedrag van ${totaal} in ${aantal} maandelijkse termijnen:`,
          lijst,
          `Op ${datumLang(plan.einddatum)} heb ik het volledige bedrag van ${totaal} betaald.`,
        ]

  return {
    onderwerp: `Betalingsvoorstel voor de rekening met kenmerk ${g.kenmerk}`,
    alineas: [
      "Geachte heer, mevrouw,",
      `U heeft mij een rekening gestuurd met kenmerk ${g.kenmerk}, voor een bedrag van ${totaal}.`,
      "Op dit moment kan ik dit bedrag niet in één keer betalen. Ik wil het wel helemaal betalen. Daarom doe ik u het volgende voorstel.",
      ...voorstel,
      "Ik betaal via mijn eigen bank, op het rekeningnummer en met het kenmerk dat op de rekening staat.",
      "Ik vraag u om tijdens deze regeling geen extra kosten in rekening te brengen en geen incassobureau in te schakelen. Zolang ik mij aan deze afspraken houd, is dat niet nodig.",
      "Dit is een voorstel. Het is pas een afspraak als u ermee akkoord gaat. " +
        `Wilt u mij uiterlijk ${datumLang(plusDagen(g.datum, REACTIE_DAGEN))} per e-mail laten weten of u akkoord gaat? ` +
        `Hoor ik niets, dan begin ik op ${datumLang(plan.termijnen[0].vervaldatum)} toch met betalen volgens dit voorstel. ` +
        `U kunt antwoorden op deze e-mail. Uw antwoord komt dan direct bij mij, op ${g.email}.`,
      "Met vriendelijke groet,",
      g.naam,
    ],
  }
}
