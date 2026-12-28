"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { Veldengroep } from "@/components/ui/veldengroep"
import { StapKnoppen, Veld } from "../aanvragen/onderdelen"
import { T } from "./teksten"

// De code van 6 cijfers uit de mail. Gebruikt in de aanvraag (stap 6) en bij inloggen.
// In het klikmodel komt er geen mail: elke code van 6 cijfers is goed.
export function CodeInvullen({
  email,
  onAnderAdres,
  onGoed,
}: {
  email: string
  onAnderAdres: () => void
  onGoed: () => void
}) {
  const [code, setCode] = useState("")
  const [fout, setFout] = useState<string>()
  const [melding, setMelding] = useState<string>()

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    if (!/^\d{6}$/.test(code.replace(/\s/g, ""))) {
      setFout(T.code.fout)
      return
    }
    onGoed()
  }

  return (
    <form onSubmit={verstuur} className="flex flex-col gap-8" noValidate>
      <Kaart as="div" className="gap-1 font-sans">
        <p className="text-sm text-muted-foreground">{T.code.gestuurdNaar}</p>
        <p className="font-medium break-all text-ink">{email}</p>
        <p className="text-sm text-muted-foreground">{T.code.spam}</p>
        <Button type="button" onClick={onAnderAdres} variant="tertiair" size="klein" className="-ml-4 self-start">
          {T.code.anderAdres}
        </Button>
      </Kaart>

      <Veldengroep>
        <Veld
          id="code"
          label={T.code.label}
          voorbeeld={T.code.voorbeeld}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          autoFocus
          waarde={code}
          fout={fout}
          onWaarde={(w) => {
            setCode(w)
            if (fout && /^\d{6}$/.test(w)) setFout(undefined)
          }}
          onVerlaten={() => {}}
        />
        <p className="font-sans text-sm text-muted-foreground">{T.code.klikmodel}</p>
      </Veldengroep>

      <StapKnoppen>
        <Button type="submit" variant="primair" size="groot">
          {T.code.knop}
        </Button>
      </StapKnoppen>

      <div className="flex flex-col gap-2" aria-live="polite">
        <Button
          type="button"
          onClick={() => setMelding(T.code.nieuweGestuurd)}
          variant="tertiair"
          size="klein"
          className="-ml-4 self-start"
        >
          {T.code.nieuwe}
        </Button>
        {melding && <p className="font-sans text-sm text-muted-foreground">{melding}</p>}
      </div>
    </form>
  )
}
