// Alle instellingen en voorbeeldgegevens van het klikmodel op één plek.
// Pas hier iets aan en het verandert overal.

// Hoe lang een pauze mag duren (in maanden). 0 is "geen pauze".
export const PAUZE_KEUZES = [1, 2, 3, 0]

// In hoeveel keer je daarna mag betalen. 1 is "in één keer".
export const TERMIJN_KEUZES = [1, 3, 6, 12]

// Een termijn is nooit kleiner dan dit bedrag (in centen). Keuzes die lager uitkomen, tonen we niet.
export const KLEINSTE_TERMIJN_CENTEN = 1000

// Het bedrijf heeft zoveel dagen om te antwoorden.
export const REACTIE_DAGEN = 14

// Zoveel dagen voor een betaling sturen we een herinnering. Vanaf dan staat de betaling bovenaan Mijn plan.
export const HERINNERING_DAGEN = 3

// Zoveel dagen na de laatste betaling wissen we alles vanzelf.
// In die dagen kun je een vergissing nog terugdraaien.
export const WIS_NA_DAGEN = 7

// Bedrijven die we al kennen. Bij deze bedrijven hoeft de gebruiker geen e-mailadres in te vullen.
// De adressen zijn verzonnen, alleen voor het klikmodel.
export const BEKENDE_BEDRIJVEN = [
  { naam: "Zilveren Kruis", email: "betalingsregeling@zilverenkruis.voorbeeld" },
  { naam: "Vattenfall", email: "betalingsregeling@vattenfall.voorbeeld" },
  { naam: "Eneco", email: "betalingsregeling@eneco.voorbeeld" },
  { naam: "Essent", email: "betalingsregeling@essent.voorbeeld" },
  { naam: "Ziggo", email: "betalingsregeling@ziggo.voorbeeld" },
  { naam: "KPN", email: "betalingsregeling@kpn.voorbeeld" },
  { naam: "Odido", email: "betalingsregeling@odido.voorbeeld" },
  { naam: "Vitens", email: "betalingsregeling@vitens.voorbeeld" },
  { naam: "CZ", email: "betalingsregeling@cz.voorbeeld" },
  { naam: "VGZ", email: "betalingsregeling@vgz.voorbeeld" },
  { naam: "Menzis", email: "betalingsregeling@menzis.voorbeeld" },
  { naam: "Woonstad Rotterdam", email: "betalingsregeling@woonstad.voorbeeld" },
]
