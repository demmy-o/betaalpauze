// De stappen van de aanvraag, in volgorde. Het nummer staat in de adresbalk: /klikmodel?stap=3
export const STAP = { bedrijf: 1, rekening: 2, pauze: 3, plan: 4, jij: 5, code: 6, controleer: 7 }
export const AANTAL_STAPPEN = 7

// Kom je via "Wijzig" op een stap, dan ga je daarna terug naar de controle (stap 7).
export function stapAdres(stap: number, wijzigen = false) {
  return `/klikmodel?stap=${stap}${wijzigen ? "&wijzig=1" : ""}`
}
