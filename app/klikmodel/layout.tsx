import { Suspense } from "react"
import { Kopbalk } from "@/components/ui/kopbalk"
import { DemoBalk } from "./DemoBalk"
import { KlikKop } from "./KlikKop"

export const metadata = {
  title: "Klikmodel · Betaalpauze.nl",
  robots: { index: false, follow: false },
}

// Het klikmodel: de hele reis zonder backend. Bovenaan de demobalk, daaronder de kopbalk.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBalk />
      <Suspense fallback={<Kopbalk />}>
        <KlikKop />
      </Suspense>
      {children}
    </>
  )
}
