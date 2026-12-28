import Link from "next/link"
import { CircleCheckIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Kaart } from "@/components/ui/kaart"
import { Pagina } from "@/components/ui/pagina"
import { T } from "../teksten"

// Het einde: alles is gewist. Vanzelf na de laatste betaling (reden=klaar), of omdat de gebruiker stopte.
export default async function GewistPagina({ searchParams }: { searchParams: Promise<{ reden?: string }> }) {
  const { reden } = await searchParams

  return (
    <Pagina kolom="tekst">
      <Kaart className="gap-3">
        <CircleCheckIcon aria-hidden className="size-8 text-success" />
        <h1 className="text-h2 text-ink">{T.gewist.titel}</h1>
        <p className="text-base text-ink">{reden === "klaar" ? T.gewist.tekstKlaar : T.gewist.tekstGestopt}</p>
      </Kaart>
      <Link href="/klikmodel" className={buttonVariants({ variant: "secundair", size: "groot", className: "w-full md:w-auto md:self-start" })}>
        {T.gewist.knop}
      </Link>
    </Pagina>
  )
}
