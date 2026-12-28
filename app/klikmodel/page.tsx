import { Suspense } from "react"
import { Pagina } from "@/components/ui/pagina"
import { Aanvraag } from "./Aanvraag"

// De aanvraag: 7 korte stappen, elk met één vraag.
export default function KlikmodelPagina() {
  return (
    <Pagina kolom="stap">
      <Suspense>
        <Aanvraag />
      </Suspense>
    </Pagina>
  )
}
