"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { CircleCheckIcon } from "lucide-react"
import { datumLang, euro } from "@/lib/betaalplan"
import { Button, buttonVariants } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { beginNieuwVoorstel, meldBetaald } from "./acties"
import { wisAlles, type Zaak } from "./opslag"
import type { Moment } from "./rekenen"
import { STAP, stapAdres } from "./stappen"
import { T } from "./teksten"

// De kaart bovenaan Mijn plan: wat moet je nu doen? Altijd één boodschap en hooguit één hoofdknop.
export function NuKaart({ zaak, moment }: { zaak: Zaak; moment: Moment }) {
  const router = useRouter()
  const m = T.mijnPlan

  if (moment.soort === "klaar") {
    return (
      <Kaart className="bg-mint-soft">
        <CircleCheckIcon aria-hidden className="size-8 text-ink" />
        <h2 className="text-h2 text-ink">{m.klaarTitel}</h2>
        <p className="text-base text-ink">{m.klaarTekst(zaak.bedrijf, datumLang(moment.wisOp))}</p>
        <Button
          variant="secundair"
          size="middel"
          className="self-start"
          onClick={() => {
            wisAlles()
            router.push("/klikmodel/gewist?reden=klaar")
          }}
        >
          {m.nuWissen}
        </Button>
      </Kaart>
    )
  }

  if (moment.soort === "afgewezen") {
    return (
      <Kaart>
        <h2 className="text-h2 text-ink">{m.afgewezenTitel(zaak.bedrijf)}</h2>
        <p className="text-base text-ink">{m.afgewezenTekst}</p>
        <Button
          variant="primair"
          size="groot"
          className="w-full md:w-auto md:self-start"
          onClick={() => {
            beginNieuwVoorstel()
            router.push(stapAdres(STAP.pauze))
          }}
        >
          {m.nieuwVoorstel}
        </Button>
      </Kaart>
    )
  }

  const termijn = zaak.schema[moment.volgende]
  const bedrag = euro(termijn.bedragCenten)
  const datum = datumLang(termijn.datum)

  if (moment.soort === "betalen") {
    return (
      <Kaart>
        <h2 className="text-h2 text-ink">
          {moment.teLaat ? m.betalenTitelTeLaat(bedrag, datum) : m.betalenTitel(bedrag, datum)}
        </h2>
        <p className="text-base text-ink">{m.betalenTekst(zaak.bedrijf, zaak.kenmerk)}</p>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
          <Button variant="primair" size="groot" className="w-full md:w-auto" onClick={() => meldBetaald(moment.volgende)}>
            {m.betaaldKnop}
          </Button>
          <Link href="/klikmodel/mijn-plan/lukt-niet" className={buttonVariants({ variant: "tertiair", size: "middel" })}>
            {m.luktNiet}
          </Link>
        </div>
      </Kaart>
    )
  }

  // Wachten op antwoord, of rust tot de volgende betaling: er hoeft nu niets.
  return (
    <Kaart>
      <h2 className="text-h2 text-ink">{moment.soort === "wachten" ? m.wachtenTitel(zaak.bedrijf) : m.rustTitel}</h2>
      <p className="text-base text-ink">
        {moment.soort === "wachten" ? m.wachtenTekst(datumLang(moment.reactieVoor)) : m.rustTekst(bedrag, datum)}
      </p>
      {moment.soort === "wachten" && <p className="text-base text-ink">{m.rustTekst(bedrag, datum)}</p>}
      <Button variant="tertiair" size="klein" className="-ml-4 self-start" onClick={() => meldBetaald(moment.volgende)}>
        {m.alBetaald}
      </Button>
    </Kaart>
  )
}
