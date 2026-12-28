"use client"

import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Button, buttonVariants } from "@/components/ui/button"
import { Kopbalk } from "@/components/ui/kopbalk"
import { bewaarStand, useStand } from "./opslag"
import { AANTAL_STAPPEN } from "./stappen"
import { T } from "./teksten"

// De kopbalk van het klikmodel.
// In de aanvraag: de voortgang als groene lijn, en rechts "Inloggen" of "Mijn plan".
// Op Mijn plan: rechts "Uitloggen".
export function KlikKop() {
  const pad = usePathname()
  const zoek = useSearchParams()
  const router = useRouter()
  const stand = useStand()
  const knop = buttonVariants({ variant: "tertiair", size: "klein" })

  if (pad.startsWith("/klikmodel/mijn-plan")) {
    return (
      <Kopbalk
        rechts={
          <Button
            variant="tertiair"
            size="klein"
            onClick={() => {
              bewaarStand({ ingelogd: false })
              router.push("/klikmodel/inloggen")
            }}
          >
            {T.kop.uitloggen}
          </Button>
        }
      />
    )
  }

  if (pad !== "/klikmodel") return <Kopbalk />

  const stap = Math.min(Math.max(Number(zoek.get("stap") ?? "1") || 1, 1), AANTAL_STAPPEN)
  return (
    <Kopbalk
      gezicht
      voortgang={(stap - 1) / AANTAL_STAPPEN}
      label={`Stap ${stap} van ${AANTAL_STAPPEN}`}
      rechts={
        stand?.ingelogd && stand.zaak ? (
          <Link href="/klikmodel/mijn-plan" className={knop}>
            {T.kop.mijnPlan}
          </Link>
        ) : (
          <Link href="/klikmodel/inloggen" className={knop}>
            {T.kop.inloggen}
          </Link>
        )
      }
    />
  )
}
