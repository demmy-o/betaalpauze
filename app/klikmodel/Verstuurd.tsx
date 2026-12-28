"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { CircleCheckIcon } from "lucide-react"
import { datumLang, euro, plusDagen } from "@/lib/betaalplan"
import { buttonVariants } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { HERINNERING_DAGEN, REACTIE_DAGEN } from "./instellingen"
import { bewaarStand, useStand } from "./opslag"
import { T } from "./teksten"

// Na het versturen: wat gebeurt er nu, en wanneer? Drie momenten met een datum, en één knop.
export function Verstuurd() {
  const router = useRouter()
  const stand = useStand()
  const zaak = stand?.zaak

  // Zonder voorstel is hier niets te zien. Met voorstel: de antwoorden van de aanvraag zijn niet meer nodig.
  useEffect(() => {
    if (!stand) return
    if (!zaak) router.replace("/klikmodel")
    else if (Object.keys(stand.aanvraag).length > 0) bewaarStand({ aanvraag: {} })
  }, [stand, zaak, router])
  if (!zaak) return null

  const eerste = zaak.schema[0]
  const v = T.verstuurd

  return (
    <>
      <Kaart className="gap-3">
        <CircleCheckIcon aria-hidden className="size-8 text-success" />
        <h1 className="text-h2 text-ink">{v.titel}</h1>
        <p className="text-base text-ink">{v.tekst(zaak.bedrijf, zaak.email)}</p>
      </Kaart>

      <section className="flex flex-col gap-4">
        <h2 className="text-h3 text-ink">{v.watNu}</h2>
        <ol className="flex flex-col gap-3">
          <Moment datum={plusDagen(zaak.verstuurdOp, REACTIE_DAGEN)} titel={v.reactieTitel(zaak.bedrijf)}>
            {v.reactieTekst}
          </Moment>
          <Moment datum={plusDagen(eerste.datum, -HERINNERING_DAGEN)} titel={v.herinneringTitel}>
            {v.herinneringTekst}
          </Moment>
          <Moment datum={eerste.datum} titel={v.betalingTitel}>
            {v.betalingTekst(euro(eerste.bedragCenten))}
          </Moment>
        </ol>
      </section>

      <Link href="/klikmodel/mijn-plan" className={buttonVariants({ variant: "primair", size: "groot", className: "w-full md:w-auto md:self-start" })}>
        {v.knop}
      </Link>
    </>
  )
}

function Moment({ datum, titel, children }: { datum: string; titel: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-1 rounded-lg border border-line bg-surface p-4 font-sans">
      <p className="tabular text-sm text-muted-foreground">{datumLang(datum)}</p>
      <p className="font-medium text-ink">{titel}</p>
      <p className="text-sm text-ink">{children}</p>
    </li>
  )
}
