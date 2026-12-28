"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"
import { euro } from "@/lib/betaalplan"
import { buttonVariants } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { Statuslabel } from "@/components/ui/statuslabel"
import { Voortgangsbalk } from "@/components/ui/voortgangsbalk"
import { REACTIE_DAGEN } from "./instellingen"
import { useStand, wisAlles } from "./opslag"
import { betaaldCenten, momentVan, vandaagIn } from "./rekenen"
import { NuKaart } from "./NuKaart"
import { Reactievraag } from "./Reactievraag"
import { Betaalschema } from "./Betaalschema"
import { JeGegevens } from "./JeGegevens"
import { T } from "./teksten"

// Mijn plan. Van boven naar beneden:
// 1. waar het over gaat en hoe het ervoor staat (kop en statuslabel)
// 2. wat je nu moet doen (NuKaart), altijd één ding
// 3. hoe ver je bent (voortgang en betaalschema)
// 4. wat we van je bewaren, en de knop om alles te wissen
export function MijnPlan() {
  const router = useRouter()
  const stand = useStand()
  const zaak = stand?.zaak
  const nu = stand ? vandaagIn(stand) : ""
  const moment = zaak ? momentVan(zaak, nu, REACTIE_DAGEN) : null

  // Alles betaald en de bewaartermijn voorbij? Dan wissen we alles vanzelf.
  const wisNu = moment?.soort === "klaar" && nu >= moment.wisOp

  // Bij binnenkomst: niet ingelogd? Dan eerst inloggen. Dat checken we één keer,
  // want na het wissen ben je ook uitgelogd en ga je al naar het scherm "gewist".
  const gecheckt = useRef(false)

  useEffect(() => {
    if (!stand) return
    if (wisNu) {
      wisAlles()
      router.replace("/klikmodel/gewist?reden=klaar")
    } else if (!gecheckt.current) {
      gecheckt.current = true
      if (!stand.ingelogd) router.replace("/klikmodel/inloggen")
    }
  }, [stand, wisNu, router])

  if (!stand || !stand.ingelogd || wisNu) return null

  const m = T.mijnPlan
  if (!zaak || !moment) {
    return (
      <>
        <h1 className="text-h1 text-ink">{m.titel}</h1>
        <Kaart>
          <h2 className="text-h3 text-ink">{m.leegTitel}</h2>
          <p className="text-base text-muted-foreground">{m.leegTekst}</p>
          <Link href="/klikmodel" className={buttonVariants({ variant: "primair", size: "groot", className: "w-full md:w-auto md:self-start" })}>
            {m.leegKnop}
          </Link>
        </Kaart>
      </>
    )
  }

  const betaald = betaaldCenten(zaak)

  return (
    <>
      <header className="flex flex-col gap-3">
        {moment.soort === "klaar" ? (
          <Statuslabel soort="succes">{m.status.klaar}</Statuslabel>
        ) : zaak.reactie === "afgewezen" ? (
          <Statuslabel soort="letop">{m.status.afgewezen}</Statuslabel>
        ) : zaak.reactie === "akkoord" ? (
          <Statuslabel soort="succes">{m.status.akkoord}</Statuslabel>
        ) : (
          <Statuslabel>{m.status.wachten}</Statuslabel>
        )}
        <h1 className="text-h1 text-ink">{zaak.bedrijf}</h1>
        <p className="tabular font-sans text-base text-muted-foreground">{m.regel(euro(zaak.bedragCenten), zaak.kenmerk)}</p>
      </header>

      <NuKaart zaak={zaak} moment={moment} />

      {moment.soort !== "klaar" && <Reactievraag zaak={zaak} />}

      {moment.soort !== "afgewezen" && (
        <section className="flex flex-col gap-5">
          <h2 className="text-h3 text-ink">{m.schemaTitel}</h2>
          <Voortgangsbalk deel={betaald / zaak.bedragCenten} label={m.voortgang(euro(betaald), euro(zaak.bedragCenten))} />
          <Betaalschema zaak={zaak} moment={moment} />
        </section>
      )}

      <JeGegevens zaak={zaak} />
    </>
  )
}
