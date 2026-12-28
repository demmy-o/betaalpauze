"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Kaart } from "@/components/ui/kaart"
import { Veldengroep } from "@/components/ui/veldengroep"
import { Foutmelding } from "@/components/ui/foutmelding"
import { Stap, StapKnoppen, Veld } from "../aanvragen/onderdelen"
import type { StapDelen } from "./Aanvraag"
import { BEKENDE_BEDRIJVEN } from "./instellingen"
import { bewaarAanvraag } from "./opslag"
import { EMAIL } from "./regels"
import { STAP } from "./stappen"
import { T } from "./teksten"

type Bedrijf = { naam: string; email: string; bekend: boolean }

// Stap 1: het bedrijf. Je typt de naam en kiest uit de lijst.
// Kennen we het bedrijf niet? Dan vragen we één ding extra: het e-mailadres van de rekening.
export function StapBedrijf({ aanvraag, terug, wijzigen, onVerder }: StapDelen) {
  const [gekozen, setGekozen] = useState<Bedrijf | undefined>(aanvraag.bedrijf)
  const [zoek, setZoek] = useState("")
  const [email, setEmail] = useState(aanvraag.bedrijf?.bekend ? "" : (aanvraag.bedrijf?.email ?? ""))
  const [fout, setFout] = useState<{ naam?: string; email?: string }>({})

  const getypt = zoek.trim()
  const gevonden =
    getypt.length < 2 ? [] : BEKENDE_BEDRIJVEN.filter((b) => b.naam.toLowerCase().includes(getypt.toLowerCase())).slice(0, 5)
  const precies = gevonden.some((b) => b.naam.toLowerCase() === getypt.toLowerCase())

  function kies(bedrijf: Bedrijf) {
    setGekozen(bedrijf)
    setFout({})
  }

  function controleerEmail(waarde: string) {
    if (!waarde.trim()) return T.bedrijf.foutEmail
    if (!EMAIL.test(waarde.trim())) return T.bedrijf.foutEmailVorm
  }

  function verstuur(e: React.FormEvent) {
    e.preventDefault()
    if (!gekozen) {
      setFout({ naam: T.bedrijf.foutNaam })
      document.getElementById("bedrijf")?.focus()
      return
    }
    if (!gekozen.bekend) {
      const emailFout = controleerEmail(email)
      if (emailFout) {
        setFout({ email: emailFout })
        document.getElementById("bedrijf-email")?.focus()
        return
      }
    }
    bewaarAanvraag({ bedrijf: gekozen.bekend ? gekozen : { ...gekozen, email: email.trim() } })
    onVerder()
  }

  return (
    <form onSubmit={verstuur} noValidate>
      <Stap stap={STAP.bedrijf} titel={T.bedrijf.titel} uitleg={T.bedrijf.uitleg} terug={terug}>
        {gekozen ? (
          <>
            <Kaart as="div" rand className="gap-1">
              <p className="font-sans text-sm text-muted-foreground">{T.bedrijf.gekozen}</p>
              <p className="font-sans text-lead font-medium text-ink">{gekozen.naam}</p>
              <Button
                type="button"
                variant="tertiair"
                size="klein"
                className="-ml-4 self-start"
                onClick={() => {
                  setGekozen(undefined)
                  setZoek("")
                }}
              >
                {T.bedrijf.ander}
              </Button>
            </Kaart>

            {!gekozen.bekend && (
              <Veldengroep>
                <p className="font-sans text-sm text-ink">{T.bedrijf.emailUitleg}</p>
                <Veld
                  id="bedrijf-email"
                  label={T.bedrijf.emailLabel}
                  voorbeeld={T.bedrijf.emailVoorbeeld}
                  type="email"
                  inputMode="email"
                  autoComplete="off"
                  autoFocus
                  waarde={email}
                  fout={fout.email}
                  onWaarde={(w) => {
                    setEmail(w)
                    if (fout.email) setFout({ email: controleerEmail(w) })
                  }}
                  onVerlaten={() => email && setFout({ email: controleerEmail(email) })}
                />
              </Veldengroep>
            )}
          </>
        ) : (
          <Veldengroep>
            <div className="flex flex-col gap-2">
              <Label htmlFor="bedrijf">{T.bedrijf.label}</Label>
              <Input
                id="bedrijf"
                value={zoek}
                voorbeeld={T.bedrijf.voorbeeld}
                autoComplete="off"
                autoFocus
                aria-invalid={fout.naam ? true : undefined}
                aria-describedby={fout.naam ? "bedrijf-fout" : undefined}
                aria-controls="bedrijf-lijst"
                onChange={(e) => {
                  setZoek(e.target.value)
                  setFout({})
                }}
              />
              {fout.naam && <Foutmelding id="bedrijf-fout">{fout.naam}</Foutmelding>}

              {/* De lijst met bedrijven die passen bij wat je typt. */}
              <ul id="bedrijf-lijst" aria-label={T.bedrijf.label} className="flex flex-col gap-2 empty:hidden">
                {gevonden.map((b) => (
                  <li key={b.naam}>
                    <Lijstknop onClick={() => kies({ ...b, bekend: true })}>{b.naam}</Lijstknop>
                  </li>
                ))}
                {getypt.length >= 2 && !precies && (
                  <li>
                    <Lijstknop zacht onClick={() => kies({ naam: getypt, email: "", bekend: false })}>
                      {T.bedrijf.nietInLijst(getypt)}
                    </Lijstknop>
                  </li>
                )}
              </ul>
            </div>
          </Veldengroep>
        )}

        <StapKnoppen>
          <Button type="submit" variant="primair" size="groot">
            {wijzigen ? T.controleer.knopTerug : T.bedrijf.knop}
          </Button>
        </StapKnoppen>
      </Stap>
    </form>
  )
}

// Eén regel in de lijst met bedrijven. Zacht: de regel "Staat het er niet bij?".
function Lijstknop({ zacht, onClick, children }: { zacht?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-12 w-full cursor-pointer items-center rounded-md border border-line bg-surface px-4 py-2 text-left font-sans text-base transition-colors duration-[120ms] hover:border-ink ${zacht ? "text-ink-soft" : "font-medium text-ink"}`}
    >
      {children}
    </button>
  )
}
