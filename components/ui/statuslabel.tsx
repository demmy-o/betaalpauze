import { cn } from "@/lib/utils"

// Betaalpauze: een klein label dat de stand van iets zegt, zoals "Wacht op antwoord" of "Akkoord".
// De tekst is altijd ink. De kleur zit in de stip en de zachte achtergrond, en is nooit het enige signaal.
const soorten = {
  neutraal: { vlak: "bg-neutraal-tint", stip: "bg-leisteen" },
  succes: { vlak: "bg-success-tint", stip: "bg-ink" },
  letop: { vlak: "bg-warning-tint", stip: "bg-ink" },
}

function Statuslabel({
  soort = "neutraal",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { soort?: keyof typeof soorten }) {
  return (
    <span
      data-slot="statuslabel"
      className={cn(
        "inline-flex h-7 w-fit items-center gap-2 rounded-sm px-2 font-sans text-caption font-medium text-ink",
        soorten[soort].vlak,
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-2 rounded-full", soorten[soort].stip)} />
      {children}
    </span>
  )
}

export { Statuslabel }
