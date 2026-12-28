// Alle teksten van het klikmodel op één plek, per scherm.
// Een tekst met een naam of bedrag erin is een functie: (bedrijf) => `...`.

import { WIS_NA_DAGEN, HERINNERING_DAGEN } from "./instellingen"

export const T = {
  demobalk: {
    label: "Klikmodel.",
    uitleg: "Er wordt niets verstuurd en niets bewaard buiten deze browser.",
    vandaag: (datum: string) => `Vandaag is het ${datum}.`,
    vooruit: "Naar het volgende moment",
    opnieuw: "Begin opnieuw",
  },

  kop: {
    inloggen: "Inloggen",
    mijnPlan: "Mijn plan",
    uitloggen: "Uitloggen",
  },

  bedrijf: {
    titel: "Bij welk bedrijf staat je rekening open?",
    uitleg: "Houd de rekening erbij. Je bent in ongeveer 2 minuten klaar.",
    label: "Naam van het bedrijf",
    voorbeeld: "Zilveren Kruis",
    nietInLijst: (naam: string) => `Staat het er niet bij? Gebruik "${naam}"`,
    gekozen: "Je voorstel gaat naar",
    ander: "Ander bedrijf kiezen",
    emailLabel: "E-mailadres van het bedrijf",
    emailVoorbeeld: "klantenservice@bedrijf.nl",
    emailUitleg: "Dit bedrijf kennen we nog niet. Het e-mailadres staat meestal op de rekening.",
    knop: "Verder naar de rekening",
    foutNaam: "Kies een bedrijf uit de lijst, of typ de naam van je rekening over.",
    foutEmail: "Vul het e-mailadres van het bedrijf in. Het staat meestal op de rekening.",
    foutEmailVorm: "Dit e-mailadres klopt niet helemaal. Check of je geen typefout hebt gemaakt.",
  },

  rekening: {
    titel: "Om welke rekening gaat het?",
    uitleg: (bedrijf: string) => `Met het bedrag en het kenmerk weet ${bedrijf} over welke rekening je het hebt.`,
    bedragLabel: "Bedrag dat je moet betalen",
    bedragVoorbeeld: "248,50",
    kenmerkLabel: "Factuurnummer of kenmerk",
    kenmerkVoorbeeld: "2026-004512",
    knop: "Verder naar je pauze",
    foutBedrag: "Vul het bedrag in dat op de rekening staat.",
    foutBedragVorm: "Vul het bedrag in als 248,50. Gebruik een komma voor de centen.",
    foutBedragNul: "Het bedrag moet hoger zijn dan € 0.",
    foutKenmerk: "Vul het factuurnummer of kenmerk in. Het staat bovenaan de rekening.",
  },

  pauze: {
    titel: "Hoe lang heb je een pauze nodig?",
    uitleg: (bedrijf: string) => `In je pauze betaal je niets aan ${bedrijf}.`,
    legenda: "Lengte van je pauze",
    tot: (datum: string) => `Je betaalt niets tot ${datum}`,
    geen: "Geen pauze",
    geenUitleg: "Je betaalt in termijnen en begint over een maand",
    knop: "Verder naar je betaalplan",
    fout: "Kies hoe lang je een pauze nodig hebt.",
  },

  plan: {
    titelNaPauze: "Hoe wil je daarna betalen?",
    titelZonderPauze: "In hoeveel termijnen wil je betalen?",
    uitleg: (bedrag: string) => `Je moet ${bedrag} betalen. Kies wat voor jou haalbaar is.`,
    legenda: "Je betaalplan",
    inEenKeer: "In één keer",
    inEenKeerUitleg: (bedrag: string, datum: string) => `${bedrag} op ${datum}`,
    termijnen: (n: number) => `${n} termijnen`,
    termijnenUitleg: (bedrag: string, datum: string) => `${bedrag} per maand, klaar op ${datum}`,
    schemaTitel: "Zo ziet je voorstel eruit",
    totaal: "Totaal",
    pauzeRegel: (datum: string) => `Tot ${datum} betaal je niets.`,
    knop: "Verder naar je gegevens",
    fout: "Kies hoe je wilt betalen.",
  },

  jij: {
    titel: "Namens wie sturen we het voorstel?",
    uitleg: (bedrijf: string) =>
      `Met je naam weet ${bedrijf} wie je bent. Op je e-mailadres krijg je het antwoord en onze herinneringen.`,
    naamLabel: "Je voor- en achternaam",
    naamVoorbeeld: "Sanne de Vries",
    emailLabel: "Je e-mailadres",
    emailVoorbeeld: "sanne@voorbeeld.nl",
    knop: "Stuur mij een code",
    foutNaam: "Vul je voor- en achternaam in, zoals die op de rekening staan.",
    foutEmail: "Vul je e-mailadres in. Daar sturen we de code naartoe.",
    foutEmailVorm: "Dit e-mailadres klopt niet helemaal. Check of je geen typefout hebt gemaakt.",
  },

  code: {
    titel: "Vul de code uit je mail in",
    uitleg: "Zo weten we dat jij het bent. Niemand anders kan een voorstel uit jouw naam sturen.",
    gestuurdNaar: "Code gestuurd naar",
    spam: "Zie je geen mail? Kijk ook in je spammap.",
    anderAdres: "Ander e-mailadres gebruiken",
    label: "Code uit je mail",
    voorbeeld: "123456",
    klikmodel: "In het klikmodel komt er geen mail. Elke code van 6 cijfers werkt.",
    knop: "Code bevestigen",
    nieuwe: "Geen code gekregen? Stuur een nieuwe",
    nieuweGestuurd: "We hebben een nieuwe code gestuurd.",
    fout: "De code heeft 6 cijfers. Check of je er geen mist.",
  },

  controleer: {
    titel: "Klopt je voorstel?",
    uitleg: (bedrijf: string) => `Pas als jij op versturen drukt, gaat het naar ${bedrijf}.`,
    aan: "Aan",
    rekening: "Rekening",
    kenmerk: (kenmerk: string) => `kenmerk ${kenmerk}`,
    pauze: "Pauze",
    geenPauze: "Geen pauze",
    pauzeTot: (duur: string, datum: string) => `${duur}, tot ${datum}`,
    betalen: "Daarna betaal je",
    betalenZonderPauze: "Je betaalt",
    van: "Van",
    wijzig: "Wijzig",
    wijzigLabel: (wat: string) => `Wijzig: ${wat}`,
    brief: "Lees de brief die we sturen",
    afspraak: (bedrijf: string) => `Een voorstel is pas een afspraak als ${bedrijf} akkoord gaat.`,
    bewaren: `We bewaren alleen wat hierboven staat. ${WIS_NA_DAGEN} dagen na je laatste betaling wissen we alles vanzelf.`,
    knop: "Voorstel versturen",
    knopTerug: "Terug naar je voorstel",
  },

  verstuurd: {
    titel: "Je voorstel is verstuurd",
    tekst: (bedrijf: string, email: string) =>
      `Je brief is naar ${bedrijf} gestuurd. Een kopie staat in je mailbox, op ${email}.`,
    watNu: "Wat gebeurt er nu?",
    reactieTitel: (bedrijf: string) => `${bedrijf} antwoordt`,
    reactieTekst: "Het bedrijf heeft tot deze dag om te antwoorden. Het antwoord komt direct in jouw mailbox, niet bij ons.",
    herinneringTitel: "Wij sturen een herinnering",
    herinneringTekst: `${HERINNERING_DAGEN} dagen voor je eerste betaling krijg je van ons een mail.`,
    betalingTitel: "Je eerste betaling",
    betalingTekst: (bedrag: string) =>
      `Je betaalt ${bedrag} via je eigen bank. Hoor je niets van het bedrijf? Dan begin je toch, zoals in je voorstel staat.`,
    knop: "Naar Mijn plan",
  },

  mijnPlan: {
    titel: "Mijn plan",
    regel: (bedrag: string, kenmerk: string) => `${bedrag} · kenmerk ${kenmerk}`,
    leegTitel: "Je hebt nog geen betaalvoorstel",
    leegTekst: "Hier zie je straks je voorstel, je betaalschema en wat het bedrijf heeft geantwoord. Een voorstel maken duurt ongeveer 2 minuten.",
    leegKnop: "Voorstel maken",

    status: {
      wachten: "Wacht op antwoord",
      akkoord: "Akkoord",
      afgewezen: "Niet akkoord",
      klaar: "Alles betaald",
    },

    // De kaart bovenaan: wat moet je nu doen?
    wachtenTitel: (bedrijf: string) => `Je wacht op antwoord van ${bedrijf}`,
    wachtenTekst: (datum: string) =>
      `Het bedrijf heeft tot ${datum} om te antwoorden. Het antwoord komt in jouw mailbox. Je hoeft nu niets te betalen.`,
    rustTitel: "Je hoeft nu niets te doen",
    rustTekst: (bedrag: string, datum: string) =>
      `Je volgende betaling is ${bedrag} op ${datum}. We mailen je ${HERINNERING_DAGEN} dagen van tevoren.`,
    betalenTitel: (bedrag: string, datum: string) => `Betaal ${bedrag} op ${datum}`,
    betalenTitelTeLaat: (bedrag: string, datum: string) => `Je betaling van ${bedrag} stond op ${datum}`,
    betalenTekst: (bedrijf: string, kenmerk: string) =>
      `Je betaalt via je eigen bank aan ${bedrijf}. Gebruik het rekeningnummer van de rekening en kenmerk ${kenmerk}.`,
    betaaldKnop: "Ik heb betaald",
    alBetaald: "Ik heb al betaald",
    luktNiet: "Het lukt deze keer niet",
    klaarTitel: "Je hebt alles betaald",
    klaarTekst: (bedrijf: string, datum: string) =>
      `Je hebt je afspraak met ${bedrijf} nagekomen. Op ${datum} wissen we je gegevens vanzelf.`,
    nuWissen: "Nu al wissen",
    afgewezenTitel: (bedrijf: string) => `${bedrijf} gaat niet akkoord`,
    // Inhoudstekst, overgenomen uit de huidige bètaversie (ReactieKiezen).
    afgewezenTekst:
      "Vraag het bedrijf wat wel kan, bijvoorbeeld een kleiner bedrag per maand. Kom je er niet uit? Het Juridisch Loket helpt gratis, via juridischloket.nl of 0900 8020.",
    nieuwVoorstel: "Nieuw voorstel maken",

    // Het antwoord van het bedrijf vult de gebruiker zelf in.
    reactieVraag: (bedrijf: string) => `Heeft ${bedrijf} al geantwoord?`,
    reactieAkkoord: "Ja, akkoord",
    reactieAfgewezen: "Ja, niet akkoord",
    reactieTerug: "Toch nog geen antwoord",
    akkoordMelding: "Je afspraak staat. Betaal volgens je schema.",

    voortgang: (betaald: string, totaal: string) => `${betaald} van ${totaal} betaald`,
    schemaTitel: "Je betaalschema",
    pauzeTot: (datum: string) => `Pauze tot ${datum}`,
    betaald: "Betaald",
    nogTeBetalen: "Nog te betalen",
    nuBetalen: "Nu betalen",
    tochNiet: "Toch niet betaald",

    gegevensTitel: "Wat we van je bewaren",
    gegevensTekst: `Alleen dit. ${WIS_NA_DAGEN} dagen na je laatste betaling wissen we alles vanzelf. Je hoeft daar niets voor te doen.`,
    gegevensBedrijf: "Bedrijf",
    gegevensRekening: "Rekening",
    gegevensPlan: "Je plan",
    gegevensPlanWaarde: (aantal: number) => (aantal === 1 ? "1 betaling, met datum en bedrag" : `${aantal} betalingen, met datum en bedrag`),
    gegevensNaam: "Je naam",
    gegevensEmail: "Je e-mailadres",
    stoppen: "Stop en wis alles nu",
    stoppenVraag: "Weet je het zeker? Je plan en je gegevens zijn dan weg. Dat kun je niet terugdraaien.",
    stoppenJa: "Ja, wis alles",
    stoppenNee: "Nee, bewaar mijn plan",
  },

  luktNiet: {
    titel: "Lukt het deze keer niet?",
    uitleg: "Dat kan gebeuren. Kies wat je wilt doen.",
    legenda: "Wat wil je doen?",
    opschuiven: "Een maand opschuiven",
    opschuivenUitleg: (datum: string) => `Deze betaling en alles erna schuiven een maand op. Je eerstvolgende betaling wordt ${datum}.`,
    hulp: "Ik wil hulp",
    hulpUitleg: "Bekijk waar je gratis hulp kunt krijgen.",
    // Inhoudstekst: plaatshouder. Moet nog geschreven worden.
    hulpTekst: "Hier komt tekst over waar je gratis hulp krijgt bij geldzorgen.",
    opschuivenLetOp: (bedrijf: string) =>
      `Let op: laat ${bedrijf} zelf weten dat je later betaalt. Wij sturen hier geen bericht over.`,
    knopOpschuiven: "Betaling opschuiven",
    knopTerug: "Terug naar Mijn plan",
    fout: "Kies wat je wilt doen.",
  },

  inloggen: {
    titel: "Inloggen",
    uitleg: "Vul het e-mailadres in waarmee je je voorstel hebt verstuurd. Je krijgt een code per mail.",
    emailLabel: "Je e-mailadres",
    knop: "Stuur mij een code",
  },

  gewist: {
    titel: "Je gegevens zijn gewist",
    tekstKlaar: "Je hebt alles betaald en je plan is afgerond. We hebben niets meer van je bewaard.",
    tekstGestopt: "Je plan is gestopt. We hebben niets meer van je bewaard.",
    knop: "Nieuw voorstel maken",
  },
}
