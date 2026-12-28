"use client"

import { useRouter } from "next/navigation"
import { Stap } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { CodeInvullen } from "./CodeInvullen"
import { bewaarAanvraag, bewaarStand } from "./opslag"
import { STAP, stapAdres } from "./stappen"
import { T } from "./teksten"

// Stap 6: de code uit je mail. Daarna ben je ook meteen ingelogd, zonder wachtwoord.
export function StapCode({ aanvraag, wijzigen, onVerder }: StapDelen) {
  const router = useRouter()

  return (
    <Stap stap={STAP.code} titel={T.code.titel} uitleg={T.code.uitleg} terug={stapAdres(STAP.jij, wijzigen)}>
      <CodeInvullen
        email={aanvraag.email!}
        onAnderAdres={() => router.push(stapAdres(STAP.jij, wijzigen))}
        onGoed={() => {
          bewaarAanvraag({ codeBevestigd: true })
          bewaarStand({ ingelogd: true })
          onVerder()
        }}
      />
    </Stap>
  )
}
