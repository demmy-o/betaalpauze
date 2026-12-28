# Klikmodel: de nieuwe flow met zo min mogelijk gegevens

Stand: 28 december 2026. Dit is een klikmodel om de UX te toetsen. Er zit geen backend achter.
Het is de input voor het aanpassen van de echte bètaversie (`/aanvragen` en `/mijn-plan`). Die is niet aangeraakt.

## Starten

`npm run dev` en dan naar `/klikmodel`. Er zijn geen sleutels of `.env` nodig.
Alles staat in de browser (localStorage). De gele balk bovenaan is gereedschap voor de tester:
"Naar het volgende moment" zet de datum vooruit, "Begin opnieuw" wist alles.

## Wat we vragen (en wat niet meer)

| We vragen | Waarom het nodig is |
|---|---|
| Bedrijf (naam) | Aan wie het voorstel gaat |
| E-mailadres van het bedrijf | Alleen als we het bedrijf niet kennen |
| Bedrag | Om het plan uit te rekenen |
| Factuurnummer of kenmerk | Zodat het bedrijf de rekening vindt |
| Je naam | Zodat het bedrijf weet wie je bent |
| Je e-mailadres | Code, kopie, antwoord en herinneringen |

Vervallen ten opzichte van de huidige bèta: de vraag "Klopt de factuur?", factuurdatum, klantnummer,
voornaam en achternaam apart, straat, postcode, plaats, de postroute en de eigen toelichting in de brief.

## De schermen

Aanvraag (`/klikmodel?stap=1` tot `7`), één vraag per scherm:

1. Bedrijf: typen en kiezen uit de lijst. Onbekend bedrijf: één extra veld voor het e-mailadres.
2. Rekening: bedrag en kenmerk.
3. Pauze: 1, 2 of 3 maanden, of geen pauze. Bij elke keuze staat de datum.
4. Betaalplan: in één keer, of 3, 6 of 12 termijnen. Elke keuze toont het bedrag per maand en de einddatum. Daaronder het hele schema.
5. Jij: naam en e-mailadres.
6. Code uit je mail (in het klikmodel werkt elke 6 cijfers).
7. Controleren: alles op een rij met "Wijzig" per regel, de brief uitklapbaar, en pas dan versturen.

Daarna:

- `/klikmodel/verstuurd`: wat gebeurt er nu, met drie data.
- `/klikmodel/mijn-plan`: status, één kaart "wat moet je nu doen", voortgang, betaalschema, en "Wat we van je bewaren".
- `/klikmodel/mijn-plan/lukt-niet`: een maand opschuiven, of hulp.
- `/klikmodel/inloggen`: e-mailadres en code.
- `/klikmodel/gewist`: het einde, na automatisch wissen of zelf stoppen.

Mijn plan kent vijf momenten (zie `momentVan` in `rekenen.ts`): wachten op antwoord, rust, betalen, niet akkoord en klaar.

## Wissen na het aflossen

- Meldt de gebruiker de laatste betaling, dan staat er: "Op [datum] wissen we je gegevens vanzelf."
- Dat is 7 dagen later (`WIS_NA_DAGEN`). In die dagen kan een vergissing terug met "Toch niet betaald".
- Na die datum is alles weg en ziet de gebruiker "Je gegevens zijn gewist". "Nu al wissen" kan ook.
- Altijd beschikbaar onderaan Mijn plan: "Stop en wis alles nu", met één bevestiging.

## Waar staat wat

Alles staat plat in `app/klikmodel/`:

- `teksten.ts`: alle teksten, per scherm.
- `instellingen.ts`: pauzekeuzes, termijnkeuzes, kleinste termijn, dagen, en de voorbeeldbedrijven.
- `opslag.ts`: wat het klikmodel onthoudt. `acties.ts`: wat de gebruiker op Mijn plan kan doen.
- `rekenen.ts`: vertaalt de keuzes naar een plan. De rekenregels zelf komen uit `lib/betaalplan.ts`, dezelfde als de echte bèta.
- `Stap*.tsx`: één bestand per stap. `MijnPlan.tsx`, `NuKaart.tsx`, `Reactievraag.tsx`, `Betaalschema.tsx`, `JeGegevens.tsx`: Mijn plan.

Hergebruikt uit het design system: Kopbalk, Pagina, Stap, Veld, Veldengroep, Keuzekaart, Kaart, Button, Foutmelding.

Nieuw, met story:

- `components/ui/statuslabel.tsx` (Basis/Statuslabel)
- `components/ui/voortgangsbalk.tsx` (Basis/Voortgangsbalk)
- `app/klikmodel/Gegevensrij.tsx` (Formulier/Gegevensrij)

Gewijzigd buiten het klikmodel: `middleware.ts` slaat `/klikmodel` over (anders heeft de pagina Supabase-sleutels nodig),
en `stories/Welkom.mdx` noemt de nieuwe onderdelen.

## Wat ik op Mobbin zag en gebruikte

Mobbin toont losse flows zonder inlog. Bekeken: Wise (geld sturen, controleren), Affirm (plan kiezen, beheren),
Klarna (betaalplan), Monzo, Lemonade, Starling (account sluiten) en de betaalpagina van Stripe.

- Wise, controleren: label en waarde per regel, met "Wijzig" erbij. Zo is stap 7 gebouwd.
- Affirm en Klarna, plan kiezen: keuzekaarten met het gevolg in de kaart ("€ 82,83 per maand, klaar op ..."), en het totaal eronder. Zo is stap 4 gebouwd.
- Stripe en Affirm, overzicht: status bovenaan, eerst wat je nu moet doen, daaronder het schema met een voortgangsbalk. Zo is Mijn plan gebouwd.
- Starling, sluiten: eerst zeggen wat de gevolgen zijn, dan bevestigen. Zo werkt "Stop en wis alles nu".
- Knoppen noemen de volgende stap ("Verder naar je betaalplan").
- Bewust niet overgenomen: labels als "aanbevolen" of "meest gekozen" bij een plan. Dat stuurt mensen met geldzorgen.

## Tekstlijst

Alle UX-teksten staan in `teksten.ts`. Let op deze inhoudsteksten:

- **De brief** (`brief.ts`): de zinnen komen uit `lib/brief.ts`, maar de eerste alinea en het onderwerp zijn aangepast omdat de factuurdatum, het klantnummer en het adres weg zijn. Nakijken, ook door de jurist.
- **Niet akkoord** (`mijnPlan.afgewezenTekst`): overgenomen uit de huidige bèta.
- **Hulp bij "het lukt niet"** (`luktNiet.hulpTekst`): plaatshouder, moet nog geschreven worden.

## Getest

- `npm run build`, `npm run lint` op de nieuwe bestanden en `npm run build-storybook` slagen.
- De hele reis doorlopen in Chrome op 375 en 1440 px: aanvraag met fouten, wijzigen vanaf de controle, versturen,
  akkoord, betalen, opschuiven, terugdraaien, automatisch wissen, inloggen en de lege staat. Geen fouten in de console.
- Niet gedaan: de skills `ontwerp-critique` en `toets`, en een test met een schermlezer.

## Beslissingen + waarom

| # | Beslissing | Waarom | Basis |
|---|---|---|---|
| 1 | Zes gegevens, geen adres, datum of klantnummer | Het bedrijf vindt de rekening met naam en kenmerk. Minder vragen, minder om te bewaren | Aanname |
| 2 | Eerst de pauze, dan het betaalplan, als twee losse vragen | Volgt hoe de gebruiker denkt: "even niets, en dan?". Vervangt de drie soorten voorstel | Aanname |
| 3 | Vaste keuzes (in één keer, 3, 6, 12) met het gevolg in de kaart | Vergelijken in één blik, geen keuzelijst | Bewijs: Affirm en Klarna op Mobbin |
| 4 | Naam en e-mailadres pas na het plan | Eerst zien wat het oplevert, dan gegevens geven | Aanname |
| 5 | Mijn plan toont bovenaan één ding: wat je nu moet doen | Rust. De gebruiker hoeft het schema niet zelf te lezen | Bewijs: Stripe en Affirm op Mobbin |
| 6 | Automatisch wissen 7 dagen na de laatste betaling, en altijd zelf kunnen wissen | Wens van Demmy. De 7 dagen zijn er om een vergissing terug te draaien | Aanname (de 7 dagen) |
| 7 | Gebouwd naast de bèta op `/klikmodel`, op branch `ux-klikmodel` | De echte bèta blijft werken. Niets is gecommit | Klantcontext: CLAUDE.md |

**Open vragen voor Demmy**
- Is 7 dagen bewaren na de laatste betaling goed, of moet het meteen weg?
- Wat gebeurt er met de gegevens bij "niet akkoord" of als iemand nooit meer terugkomt? Nu blijft het staan.
- Kan het echt zonder adres? Sommige bedrijven willen een adres of klantnummer om iemand te vinden. Het kenmerk is nu het enige houvast.
- "Een maand opschuiven" stuurt geen bericht naar het bedrijf. Het scherm zegt dat eerlijk. Moet Betaalpauze dat bericht later wel sturen?
- De branch heet `ux-klikmodel` en komt van `main`. CLAUDE.md noemt `mvp` als werkbranch. Zeg het als het daarheen moet.

**Buiten scope gevonden**
- Wat: `CLAUDE.md` beschrijft een oude projectstructuur (`CopyContext`, `app/components/steps`). Waar: bovenaan `CLAUDE.md`. Waarom het ertoe doet: een agent zoekt naar bestanden die niet bestaan.
