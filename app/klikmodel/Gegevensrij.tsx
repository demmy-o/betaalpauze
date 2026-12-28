import Link from "next/link"

// Eén regel in een samenvatting: links wat het is, rechts de waarde, en eventueel een link "Wijzig".
// Gebruik in een <dl>. Tussen de regels staat een dunne lijn.
export function Gegevensrij({
  naam,
  wijzig,
  wijzigLabel,
  wijzigTekst,
  children,
}: {
  naam: string
  wijzig?: string // het adres van de stap waar je dit aanpast
  wijzigLabel?: string // voor schermlezers: "Wijzig: pauze"
  wijzigTekst?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-line py-3 font-sans first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex min-w-0 flex-col gap-0.5">
        <dt className="text-sm text-muted-foreground">{naam}</dt>
        <dd className="tabular text-base break-words text-ink">{children}</dd>
      </div>
      {wijzig && (
        <Link
          href={wijzig}
          aria-label={wijzigLabel}
          className="-my-2 flex min-h-11 shrink-0 items-center text-sm text-ink underline underline-offset-4"
        >
          {wijzigTekst}
        </Link>
      )}
    </div>
  )
}
