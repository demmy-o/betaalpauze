"use client"

import { useRouter } from "next/navigation"
import { datumLang, plusDagen, vandaag } from "@/lib/betaalplan"
import { Button } from "@/components/ui/button"
import { REACTIE_DAGEN, WIS_NA_DAGEN } from "./instellingen"
import { bewaarStand, useStand, type Stand } from "./opslag"
import { momentVan, vandaagIn } from "./rekenen"
import { T } from "./teksten"

// De balk bovenaan het klikmodel. Hoort niet bij het ontwerp zelf: het is gereedschap voor de tester.
// Met "Naar het volgende moment" spring je in de tijd, zodat je het hele plan kunt doorlopen.
export function DemoBalk() {
  const router = useRouter()
  const stand = useStand()
  if (!stand) return null

  return (
    <div
      role="note"
      className="flex flex-col items-center gap-x-4 gap-y-1 border-b border-warning/30 bg-warning-tint px-5 py-2 text-center font-sans text-sm text-ink md:flex-row md:justify-center md:px-8"
    >
      <p>
        <span className="font-medium">{T.demobalk.label}</span> {T.demobalk.uitleg}{" "}
        {stand.zaak && T.demobalk.vandaag(datumLang(vandaagIn(stand)))}
      </p>
      <div className="flex gap-1">
        {stand.zaak && (
          <Button variant="tertiair" size="klein" onClick={() => bewaarStand({ dagenVooruit: volgendeMoment(stand) })}>
            {T.demobalk.vooruit}
          </Button>
        )}
        <Button
          variant="tertiair"
          size="klein"
          onClick={() => {
            bewaarStand({ aanvraag: {}, zaak: undefined, ingelogd: false, dagenVooruit: 0 })
            router.push("/klikmodel")
          }}
        >
          {T.demobalk.opnieuw}
        </Button>
      </div>
    </div>
  )
}

// Het volgende moment waarop er iets verandert op Mijn plan:
// de dag van de volgende betaling, of de dag waarop de gegevens gewist worden.
function volgendeMoment(stand: Stand) {
  const nu = vandaagIn(stand)
  const zaak = stand.zaak!
  const moment = momentVan(zaak, nu, REACTIE_DAGEN)

  let doel = plusDagen(nu, 7)
  if (moment.soort === "klaar") doel = moment.wisOp
  if (moment.soort === "wachten" || moment.soort === "rust") doel = zaak.schema[moment.volgende].datum
  if (moment.soort === "afgewezen") doel = plusDagen(nu, WIS_NA_DAGEN)

  return dagenTussen(vandaag(), doel)
}

function dagenTussen(van: string, tot: string) {
  return Math.round((Date.parse(tot) - Date.parse(van)) / 86_400_000)
}
