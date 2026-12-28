"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Veldengroep } from "@/components/ui/veldengroep"
import { Stap, Veld } from "../aanvragen/onderdelen"
import { CodeInvullen } from "./CodeInvullen"
import { bewaarStand, useStand } from "./opslag"
import { EMAIL } from "./regels"
import { T } from "./teksten"

// Inloggen zonder wachtwoord: je e-mailadres, en dan de code uit je mail. Daarna sta je op Mijn plan.
export function Inloggen() {
  const router = useRouter()
  const stand = useStand()
  const [email, setEmail] = useState("")
  const [fout, setFout] = useState<string>()
  const [codeGestuurd, setCodeGestuurd] = useState(false)

  if (!stand) return null

  function controleer(waarde: string) {
    if (!waarde.trim()) return T.jij.foutEmail
    if (!EMAIL.test(waarde.trim())) return T.jij.foutEmailVorm
  }

  if (codeGestuurd) {
    return (
      <Stap stap={1} titel={T.code.titel} terug={null}>
        <CodeInvullen
          email={email.trim()}
          onAnderAdres={() => setCodeGestuurd(false)}
          onGoed={() => {
            bewaarStand({ ingelogd: true })
            router.push("/klikmodel/mijn-plan")
          }}
        />
      </Stap>
    )
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const emailFout = controleer(email)
        setFout(emailFout)
        if (!emailFout) setCodeGestuurd(true)
      }}
    >
      <Stap stap={1} titel={T.inloggen.titel} uitleg={T.inloggen.uitleg} terug={null}>
        <Veldengroep>
          <Veld
            id="email"
            label={T.inloggen.emailLabel}
            voorbeeld={T.jij.emailVoorbeeld}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoFocus
            waarde={email}
            fout={fout}
            onWaarde={(w) => {
              setEmail(w)
              if (fout) setFout(controleer(w))
            }}
            onVerlaten={() => email && setFout(controleer(email))}
          />
        </Veldengroep>
        <Button type="submit" variant="primair" size="groot">
          {T.inloggen.knop}
        </Button>
      </Stap>
    </form>
  )
}
