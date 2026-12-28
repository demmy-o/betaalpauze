"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { datumLang, plusMaanden } from "@/lib/betaalplan"
import { Button, buttonVariants } from "@/components/ui/button"
import { Keuzekaart } from "@/components/ui/keuze"
import { Kaart } from "@/components/ui/kaart"
import { Foutmelding } from "@/components/ui/foutmelding"
import { Stap, StapKnoppen } from "../aanvragen/onderdelen"
import { schuifMaandOp } from "./acties"
import { useStand } from "./opslag"
import { T } from "./teksten"

// "Het lukt deze keer niet": twee uitwegen, zonder oordeel.
// Een maand opschuiven past het schema aan. Hulp laat zien waar je terecht kunt.
export function LuktNiet() {
  const router = useRouter()
  const stand = useStand()
  const zaak = stand?.zaak
  const [keuze, setKeuze] = useState<"opschuiven" | "hulp">()
  const [fout, setFout] = useState<string>()
  const open = zaak?.schema.find((t) => !t.betaald)

  // Zonder open betaling is hier niets te kiezen.
  useEffect(() => {
    if (stand && !open) router.replace("/klikmodel/mijn-plan")
  }, [stand, open, router])
  if (!zaak || !open) return null

  const l = T.luktNiet

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    if (!keuze) {
      setFout(l.fout)
      return
    }
    if (keuze === "opschuiven") schuifMaandOp()
    router.push("/klikmodel/mijn-plan")
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap stap={1} titel={l.titel} uitleg={l.uitleg} terug="/klikmodel/mijn-plan">
        <fieldset className="flex flex-col gap-3" aria-describedby={fout ? "lukt-niet-fout" : undefined}>
          <legend className="sr-only">{l.legenda}</legend>
          <Keuzekaart
            name="lukt-niet"
            value="opschuiven"
            checked={keuze === "opschuiven"}
            onChange={() => {
              setKeuze("opschuiven")
              setFout(undefined)
            }}
            titel={l.opschuiven}
            uitleg={l.opschuivenUitleg(datumLang(plusMaanden(open.datum, 1)))}
          />
          <Keuzekaart
            name="lukt-niet"
            value="hulp"
            checked={keuze === "hulp"}
            onChange={() => {
              setKeuze("hulp")
              setFout(undefined)
            }}
            titel={l.hulp}
            uitleg={l.hulpUitleg}
          />
          {fout && (
            <Foutmelding id="lukt-niet-fout" role="alert">
              {fout}
            </Foutmelding>
          )}
        </fieldset>

        <div aria-live="polite" className="empty:hidden">
          {keuze === "opschuiven" && (
            <Kaart as="div">
              <p className="text-base text-ink">{l.opschuivenLetOp(zaak.bedrijf)}</p>
            </Kaart>
          )}
          {keuze === "hulp" && (
            <Kaart as="div">
              <p className="text-base text-ink">{l.hulpTekst}</p>
            </Kaart>
          )}
        </div>

        {keuze === "hulp" ? (
          <Link href="/klikmodel/mijn-plan" className={buttonVariants({ variant: "primair", size: "groot" })}>
            {l.knopTerug}
          </Link>
        ) : (
          <StapKnoppen>
            <Button type="submit" variant="primair" size="groot">
              {l.knopOpschuiven}
            </Button>
          </StapKnoppen>
        )}
      </Stap>
    </form>
  )
}
