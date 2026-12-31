import type { Lang } from './routes';

/**
 * The 14 allergens that EU 1169/2011 (LMIV) requires to be declared for
 * every dish. The keys are used in menu content; these are the labels.
 */
export const ALLERGEN_KEYS = [
  'glutenhaltiges-getreide',
  'krebstiere',
  'eier',
  'fische',
  'erdnuesse',
  'sojabohnen',
  'milch',
  'schalenfruechte',
  'sellerie',
  'senf',
  'sesam',
  'schwefeldioxid-sulfite',
  'lupinen',
  'weichtiere',
] as const;

export type AllergenKey = (typeof ALLERGEN_KEYS)[number];

const de = {
  meta: { locale: 'de_DE', htmlLang: 'de' },

  nav: {
    menu: 'Menü',
    locations: 'Standorte',
    franchise: 'Franchise',
    about: 'Über uns',
    careers: 'Karriere',
    blog: 'Aktuelles',
    contact: 'Kontakt',
    order: 'Jetzt bestellen',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    skipToContent: 'Zum Hauptinhalt springen',
    language: 'Sprache',
    breadcrumb: 'Brotkrümelnavigation',
    home: 'Startseite',
  },

  home: {
    metaTitle: 'Refuel Bucket Wiesbaden | Crispy Chicken & Burger',
    metaDescription:
      'Knuspriges Hähnchen, Burger und Wraps in Wiesbaden — frisch auf Bestellung paniert und frittiert, ohne Wärmelampe. Mo–Sa 10:30–21:00 Uhr.',
    h1: 'TASTE THE\nCRUNCH',
    lead: 'Frisch auf Bestellung frittiert. Kein Wärmelampen-Essen.',
    ctaOrder: 'Jetzt bestellen',
    heroPlaces: 'Wiesbaden',
    scrollCue: 'Scrollen',
    heroBadges: [
      { icon: '⚡', label: 'Frisch' },
      { icon: '🌱', label: 'Vegan' },
    ],
    ctaMenu: 'Menü ansehen',
    marquee: [
      'FRISCH FRITTIERT',
      'CRISPY CHICKEN',
      'VEGANE OPTIONEN',
      'WIESBADEN',
    ],
    highlightsKicker: 'Aus der Karte',
    highlightsLead: 'Was am häufigsten über die Theke geht.',
    highlightsTitle1: 'Unsere',
    highlightsTitle2: 'Favoriten',
    highlightsAll: 'Vollständiges Menü',
    whyKicker: '✨ Warum wir',
    whyTitle1: 'Warum ',
    whyTitle2: 'Refuel Bucket?',
    principles: [
      {
        title: 'Frisch auf Bestellung',
        body: 'Wir frittieren erst, wenn die Bestellung steht. Nichts liegt unter einer Wärmelampe und wartet.',
      },
      {
        title: '100 % halal',
        body: 'Unser gesamtes Fleisch ist halal zertifiziert. Es gibt keine Ausnahmen und keine gemischte Fritteuse für Schweinefleisch.',
      },
      {
        title: 'Vegane Optionen',
        body: 'Der Wrap Vegan ist rein pflanzlich. Alle veganen und vegetarischen Gerichte sind in der Karte gekennzeichnet.',
      },
      {
        title: 'Allergene deklariert',
        body: 'Die Karte nennt die Allergene je Gericht und lässt sich nach allen 14 kennzeichnungspflichtigen Allergenen filtern. Die Angaben werden derzeit gegen die Rezepturen geprüft.',
      },
    ],
    orderKicker: 'Bestellen',
    orderTitle: 'Liefern lassen oder abholen',
    orderLead:
      'Wir liefern über die Plattformen unten. Zur Abholung rufen Sie am besten direkt in der Filiale an.',
    locationsKicker: 'Standorte',
    locationsTitle1: 'Unsere',
    locationsTitle2: 'Standorte',
    locationsAll: 'Alle Standorte',
    franchiseKicker: 'Franchise',
    franchiseTitle: 'Refuel Bucket als eigenen Standort führen',
    franchiseLead:
      'Wir vergeben Franchise-Standorte in Wiesbaden, im Rhein-Main-Gebiet und in weiteren Städten in Hessen. Wenn Sie Gastronomie-Erfahrung mitbringen oder als Quereinsteiger investieren möchten, sprechen wir gerne.',
    franchiseCta: 'Franchise-Informationen',
    storyKicker: '🍗 Unsere Geschichte',
    storyTitle1: 'Knusprigkeit ist',
    storyTitle2: 'eine Kunst.',
    storyP1:
      'Bei <strong>Refuel Bucket</strong> glauben wir, dass Fast Food mehr als nur schnell sein sollte — es muss vor allem eines sein: <strong>außergewöhnlich lecker</strong>.',
    storyP2:
      'Angefangen in der Türkei und mittlerweile mit zwei Filialen in Wiesbaden, bringen wir unsere Leidenschaft für das perfekte knusprige Hähnchen direkt zu Ihnen. Unser Geheimnis? Keine Kompromisse bei der Qualität.',
    storyBullets: ['Täglich frische Zutaten', 'Hausgemachte Saucen & Marinaden', 'Frisch auf Bestellung zubereitet'],
    storySignature: 'Ihr Refuel Bucket Team',
    imageAlt: {
      counter: 'Theke von Refuel Bucket mit beleuchteter Menütafel und Getränkekühlschränken',
      wingsOffer:
        'Aktion Wings Classic: Chicken Wings und Kartoffelspalten im Refuel-Bucket-Becher, 6 Stück für 7,90 € statt 10,90 €',
      naturlichBox: 'Natürlich Box für 4,90 €: knusprige Hähnchenstreifen und Kartoffelspalten in der Refuel-Bucket-Box',
      burgerMeal: 'Crispy-Chicken-Burger mit Käse, Tomate und Salat, dazu Pommes im Refuel-Bucket-Becher und eine Cola',
      chickenBucket: 'Knusprig frittierte Hähnchenteile und Kartoffelspalten im Refuel-Bucket-Becher auf einem Holzbrett',
    },
    contactKicker: '✉️ Schreiben Sie uns',
    contactTitle1: 'Nehmen Sie ',
    contactTitle2: 'Kontakt auf',
    contactVisitLabel: 'Besuchen Sie uns',
  },

  menu: {
    metaTitle: 'Menü | Refuel Bucket Wiesbaden — Preise & Allergene',
    metaDescription:
      'Die vollständige Karte von Refuel Bucket Wiesbaden: Burger, Hähnchen, Pfannen-Gerichte, Nudeln, Wraps, Salate — Preise inkl. MwSt., Allergene je Gericht.',
    h1: 'Menü',
    lead: 'Alle Preise sind Endpreise inklusive Mehrwertsteuer. Allergenangaben finden Sie bei jedem Gericht.',
    answerQuestion: 'Was gibt es bei Refuel Bucket?',
    answerBody:
      'Refuel Bucket in Wiesbaden bietet Burger, Knuspriges Hähnchen, Pfannen-Gerichte, Nudeln, Wraps, Salate, Vorspeisen, Soßen und Getränke. Es gibt vegane und vegetarische Optionen, und die Preise liegen zwischen 0,50 € und 17,90 €.',
    filterLegend: 'Nach Allergenen filtern',
    filterHint: 'Gerichte, die ein ausgewähltes Allergen enthalten, werden ausgeblendet.',
    filterReset: 'Filter zurücksetzen',
    resultCountOne: '1 Gericht entspricht der Auswahl',
    resultCountOther: '{n} Gerichte entsprechen der Auswahl',
    tabAll: 'Alle',
    tabCountOne: '1 Gericht',
    tabCountOther: '{n} Gerichte',
    empty: 'Kein Gericht entspricht dieser Auswahl.',
    price: 'Preis',
    priceOnRequest: 'auf Anfrage',
    fromPrice: 'ab {price}',
    sizeNormal: 'Normal',
    sizeLarge: 'Groß',
    pdfDownload: 'Speisekarte als PDF',
    pdfHint: 'Zum Ausdrucken oder Weiterleiten (1,1 MB)',
    allergens: 'Allergene',
    allergensNone: 'keine der 14 kennzeichnungspflichtigen',
    kcal: 'Brennwert',
    diet: 'Kennzeichnung',
    vatNote: 'Alle Preise inkl. MwSt. Bei Lieferung können abweichende Plattformpreise und Liefergebühren anfallen.',
    allergenDisclaimer:
      'Angaben zu Allergenen sind vorläufig und werden derzeit gegen die Rezepturen geprüft. Bei einer Allergie fragen Sie bitte vor der Bestellung im Restaurant nach.',
    labels: {
      halal: 'halal',
      vegan: 'vegan',
      vegetarisch: 'vegetarisch',
      scharf: 'scharf',
      bestseller: 'Bestseller',
    },
    categories: {
      burger: 'Burger',
      'knuspriges-haehnchen': 'Knuspriges Hähnchen',
      'pfannen-gerichte': 'Pfannen-Gerichte',
      nudeln: 'Nudeln',
      wraps: 'Wraps',
      salate: 'Salate',
      vorspeisen: 'Vorspeisen',
      sossen: 'Soßen',
      getraenke: 'Getränke',
    },
  },

  locations: {
    metaTitle: 'Standorte | Refuel Bucket Wiesbaden-Biebrich und Lili',
    metaDescription:
      'Refuel Bucket in Wiesbaden: unsere zwei Filialen in Biebrich (Äppelallee 69) und im Lili am Hauptbahnhof — mit Adressen, Öffnungszeiten und Anfahrt.',
    h1: 'Standorte',
    lead: 'Unsere zwei Filialen in Wiesbaden: in Biebrich und im Einkaufszentrum Lili am Hauptbahnhof.',
    answerQuestion: 'Wo ist Refuel Bucket in Wiesbaden?',
    answerBody:
      'Refuel Bucket hat zwei Filialen in Wiesbaden: Äppelallee 69 in Wiesbaden-Biebrich und im Einkaufszentrum Lili direkt am Hauptbahnhof (Bahnhofsplatz 3). Beide sind Montag bis Samstag von 10:30 bis 21:00 Uhr geöffnet, sonntags geschlossen.',
    inGermany: 'Deutschland',
    address: 'Adresse',
    phone: 'Telefon',
    email: 'E-Mail',
    hours: 'Öffnungszeiten',
    closed: 'geschlossen',
    areaServed: 'Liefergebiet',
    route: 'Route planen',
    detail: 'Zur Filiale',
    mainBranch: 'Hauptfiliale',
    orderHere: 'Hier bestellen',
    writeReview: 'Bewertung schreiben',
    googleRating: '{rating} ★ bei Google – {count} Bewertungen',
    days: {
      monday: 'Montag',
      tuesday: 'Dienstag',
      wednesday: 'Mittwoch',
      thursday: 'Donnerstag',
      friday: 'Freitag',
      saturday: 'Samstag',
      sunday: 'Sonntag',
    },
    dayShort: {
      monday: 'Mo',
      tuesday: 'Di',
      wednesday: 'Mi',
      thursday: 'Do',
      friday: 'Fr',
      saturday: 'Sa',
      sunday: 'So',
    },
  },

  map: {
    title: 'Karte',
    consentTitle: 'Karte von Google Maps',
    consentBody:
      'Wenn Sie die Karte laden, stellt Ihr Browser eine Verbindung zu Google her und überträgt dabei Ihre IP-Adresse. Details stehen in der Datenschutzerklärung.',
    load: 'Karte laden',
    loadAlways: 'Karten immer laden',
    openExternal: 'Stattdessen in Google Maps öffnen',
  },

  franchise: {
    metaTitle: 'Franchise | Refuel Bucket Standort in Hessen eröffnen',
    metaDescription:
      'Refuel Bucket vergibt Franchise-Standorte in Wiesbaden, im Rhein-Main-Gebiet und in Hessen. Konzept, Ablauf und Bewerbung im Überblick.',
    h1: 'Franchise',
    lead: 'Ein Refuel Bucket Standort in Ihrer Stadt — mit unserem Konzept, unserer Küche und unserer Einkaufsstruktur.',
    answerQuestion: 'Wie funktioniert ein Refuel Bucket Franchise?',
    answerBody:
      'Sie führen Ihren Standort als selbstständige Unternehmerin oder selbstständiger Unternehmer und nutzen dafür Marke, Rezepturen, Küchenaufbau und Lieferantenstruktur von Refuel Bucket. Wir prüfen gemeinsam den Standort, begleiten den Aufbau und schulen Ihr Team vor der Eröffnung.',
    notAnOffer:
      'Diese Seite ist eine allgemeine Information und kein bindendes Angebot. Verbindliche Angaben zu Investition, Gebühren und Vertragsbedingungen erhalten Sie im persönlichen Gespräch vor Vertragsabschluss.',
    pending: 'auf Anfrage',
    stepsTitle: 'Der Ablauf',
    steps: [
      { title: 'Erstgespräch', body: 'Wir sprechen über Ihre Erfahrung, Ihre Region und Ihre Vorstellung vom Standort.' },
      { title: 'Standortprüfung', body: 'Gemeinsame Bewertung von Lage, Fläche, Frequenz und Wettbewerb.' },
      { title: 'Konzept- und Zahlenrunde', body: 'Sie erhalten die vollständigen Unterlagen zu Investition, Gebühren und Vertragslaufzeit.' },
      { title: 'Aufbau und Schulung', body: 'Küchenplanung, Lieferantenanbindung und Training Ihres Teams vor der Eröffnung.' },
      { title: 'Eröffnung', body: 'Begleitung in den ersten Wochen im laufenden Betrieb.' },
    ],
    subpages: {
      why: 'Warum Refuel Bucket',
      figures: 'Konzept & Zahlen',
      apply: 'Bewerbung',
      faq: 'Häufige Fragen',
    },
    ctaApply: 'Franchise-Anfrage stellen',
    ctaFigures: 'Konzept und Zahlen ansehen',
  },

  franchiseWhy: {
    metaTitle: 'Warum Refuel Bucket | Franchise-Partner werden',
    metaDescription:
      'Was Refuel Bucket als Franchise-Geber mitbringt: erprobtes Küchenkonzept, halal Lieferkette, kompakter Flächenbedarf und Begleitung beim Aufbau.',
    h1: 'Warum Refuel Bucket',
    lead: 'Was Sie als Partnerin oder Partner von uns bekommen — und was Sie selbst mitbringen müssen.',
    weBringTitle: 'Was wir mitbringen',
    weBring: [
      { title: 'Erprobtes Küchenkonzept', body: 'Rezepturen, Panierverfahren, Frittierprozess und Arbeitsabläufe sind in unseren bestehenden Filialen im täglichen Betrieb erprobt.' },
      { title: 'Halal Lieferkette', body: 'Zugang zu unseren Fleischlieferanten mit Halal-Zertifizierung und zu unserer Einkaufsstruktur für Panade, Saucen und Verpackung.' },
      { title: 'Kompakter Flächenbedarf', body: 'Das Konzept ist auf kleine bis mittlere Flächen mit hohem Außer-Haus-Anteil ausgelegt und braucht keine große Gastfläche.' },
      { title: 'Aufbau und Schulung', body: 'Küchenplanung, Lieferantenanbindung, Schulung Ihres Teams und Begleitung in den ersten Wochen nach der Eröffnung.' },
      { title: 'Lieferplattformen', body: 'Anbindung an Lieferando, Uber Eats und Wolt gehört zum Standard-Setup des Standorts.' },
    ],
    youBringTitle: 'Was Sie mitbringen',
    youBring: [
      'Eigenkapital für Investition und Anlaufphase',
      'Bereitschaft, den Standort operativ selbst zu führen',
      'Gastronomie-Erfahrung oder die Bereitschaft, sie in der Schulung aufzubauen',
      'Kenntnis Ihres lokalen Markts und Ihrer Wunschlage',
      'Deutschkenntnisse für Behörden, Personal und Lieferanten',
    ],
  },

  franchiseFigures: {
    metaTitle: 'Konzept & Zahlen | Refuel Bucket Franchise',
    metaDescription:
      'Investitionsrahmen, Gebührenstruktur, Vertragslaufzeit und Flächenbedarf eines Refuel Bucket Standorts im Überblick.',
    h1: 'Konzept & Zahlen',
    lead: 'Die Eckdaten eines Standorts. Beträge nennen wir erst, wenn sie für Ihre Region und Ihre Fläche belastbar kalkuliert sind.',
    tableTitle: 'Eckdaten',
    whyPendingTitle: 'Warum hier keine Zahlen stehen',
    whyPendingBody:
      'Investitionssumme und laufende Gebühren hängen von Fläche, Zustand des Objekts, Region und Ausbaustand ab. Eine pauschale Zahl auf einer Website wäre für Ihre Standortentscheidung wertlos und für uns nicht seriös. Sie erhalten die vollständige Kalkulation schriftlich im Rahmen der vorvertraglichen Aufklärung, bevor Sie sich binden.',
    rows: {
      investment: 'Investitionsrahmen',
      entryFee: 'Eintrittsgebühr',
      royalty: 'Laufende Gebühr',
      marketingFee: 'Marketingbeitrag',
      term: 'Vertragslaufzeit',
      area: 'Flächenbedarf',
      staff: 'Team zur Eröffnung',
      openingTime: 'Vorlauf bis Eröffnung',
    },
  },

  franchiseApply: {
    metaTitle: 'Franchise-Bewerbung | Refuel Bucket',
    metaDescription:
      'Franchise-Anfrage an Refuel Bucket stellen: Angaben zu Person, Wunschregion, Erfahrung und Investitionsbereitschaft.',
    h1: 'Franchise-Bewerbung',
    lead: 'Je konkreter Ihre Angaben, desto schneller können wir einschätzen, ob Ihre Region und Ihre Vorstellung zusammenpassen.',
    formTitle: 'Ihre Anfrage',
    submit: 'Anfrage senden',
    privacyNote:
      'Ihre Angaben verwenden wir ausschließlich zur Bearbeitung dieser Franchise-Anfrage. Einzelheiten zu Zweck, Rechtsgrundlage und Speicherdauer stehen in der Datenschutzerklärung.',
    fields: {
      name: 'Name',
      email: 'E-Mail',
      phone: 'Telefon',
      city: 'Wunschregion oder Stadt',
      experience: 'Gastronomie-Erfahrung',
      capital: 'Verfügbares Eigenkapital',
      message: 'Nachricht',
      privacy: 'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung dieser Anfrage einverstanden.',
    },
    experienceOptions: {
      none: 'Keine',
      some: 'Erfahrung als Angestellte oder Angestellter',
      owner: 'Eigener Betrieb geführt',
    },
  },

  franchiseFaq: {
    metaTitle: 'Franchise FAQ | Refuel Bucket',
    metaDescription:
      'Antworten auf die häufigsten Fragen zum Refuel Bucket Franchise: Regionen, Erfahrung, Ablauf, Vertragslaufzeit und Kosten.',
    h1: 'Häufige Fragen zum Franchise',
    lead: 'Wenn Ihre Frage hier nicht steht, stellen Sie sie direkt über das Bewerbungsformular.',
  },

  about: {
    metaTitle: 'Über uns | Refuel Bucket — von İzmir nach Wiesbaden',
    metaDescription:
      'Refuel Bucket startete in İzmir und führt inzwischen zwei Filialen in Wiesbaden. Was das Konzept ausmacht und wie wir arbeiten.',
    h1: 'Über uns',
    lead: 'Von İzmir nach Wiesbaden — mit demselben Anspruch an die Panade.',
    answerQuestion: 'Wer steckt hinter Refuel Bucket?',
    answerBody:
      'Refuel Bucket ist eine Fast-Food-Marke, die in der Türkei mit drei Standorten gestartet ist und in Wiesbaden ihre ersten beiden Filialen in Deutschland betreibt. Das Konzept ist auf frittiertes Hähnchen in Halal-Qualität ausgelegt, frisch auf Bestellung zubereitet.',
    sections: [
      {
        title: 'Der Anfang in der Türkei',
        body: 'Refuel Bucket ist in der Türkei entstanden und dort in drei Städten vertreten: İstanbul, İzmir und Manisa. Das Konzept war von Beginn an auf frittiertes Hähnchen ausgelegt, das erst nach der Bestellung in die Fritteuse geht.',
      },
      {
        title: 'Der Schritt nach Wiesbaden',
        body: 'In der Äppelallee 69 in Wiesbaden-Biebrich und im Einkaufszentrum Lili am Hauptbahnhof betreiben wir unsere ersten beiden gleichrangigen Filialen in Deutschland. Rezepturen, Panierverfahren und Arbeitsabläufe sind dieselben wie in der Türkei; Lieferanten und Zertifizierungen sind auf den deutschen Markt umgestellt.',
      },
      {
        title: 'Wie wir kochen',
        body: 'Wir panieren im Haus und frittieren auf Bestellung. Das kostet in der Stoßzeit ein paar Minuten mehr, ist aber der Grund, warum die Panade beim Aufschneiden noch knackt. Saucen und Marinaden setzen wir selbst an.',
      },
      {
        title: 'Halal',
        body: 'Unser gesamtes Fleisch ist halal zertifiziert. Wir verarbeiten kein Schweinefleisch und führen keine getrennte, nicht zertifizierte Linie. Wer bei uns bestellt, muss nicht nachfragen.',
      },
    ],
  },

  careers: {
    metaTitle: 'Karriere | Jobs bei Refuel Bucket Wiesbaden',
    metaDescription:
      'Arbeiten bei Refuel Bucket in Wiesbaden: Küche, Theke und Schichtleitung. Initiativbewerbungen sind jederzeit willkommen.',
    h1: 'Karriere',
    lead: 'Wir besetzen Stellen in Küche, Theke und Schichtleitung an unserem Standort in Wiesbaden.',
    openingsTitle: 'Offene Stellen',
    noOpenings:
      'Derzeit ist keine Stelle öffentlich ausgeschrieben. Initiativbewerbungen sehen wir uns trotzdem an — schreiben Sie uns kurz, für welchen Bereich und welchen Umfang Sie sich interessieren.',
    applyCta: 'Initiativ bewerben',
    whatWeOfferTitle: 'Was Sie erwartet',
    whatWeOffer: [
      'Einarbeitung an allen Stationen, auch ohne Vorerfahrung',
      'Feste Schichtpläne statt kurzfristiger Änderungen',
      'Sonntags geschlossen',
      'Personalverpflegung während der Schicht',
    ],
  },

  blog: {
    metaTitle: 'Aktuelles | Refuel Bucket Wiesbaden',
    metaDescription:
      'Neuigkeiten von Refuel Bucket: Themen rund um halal Fast Food in Wiesbaden, unsere Küche und das Franchise-Konzept.',
    h1: 'Aktuelles',
    lead: 'Beiträge zu unserer Küche, zum Standort Wiesbaden und zum Franchise-Konzept.',
    readMore: 'Beitrag lesen',
    published: 'Veröffentlicht',
    updated: 'Aktualisiert',
    empty: 'In dieser Sprache ist noch kein Beitrag veröffentlicht.',
    backToIndex: 'Alle Beiträge',
    faqTitle: 'Häufige Fragen',
    onThisPage: 'Auf dieser Seite',
  },

  contact: {
    metaTitle: 'Kontakt | Refuel Bucket Wiesbaden',
    metaDescription:
      'Kontakt zu Refuel Bucket Wiesbaden: Telefon, E-Mail und Adressen unserer zwei Filialen (Biebrich und Lili) sowie Formular für Anfragen und Feedback.',
    h1: 'Kontakt',
    lead: 'Fragen zu Bestellungen, Catering oder Feedback zu einem Besuch — schreiben Sie uns.',
    directTitle: 'Direkt erreichbar',
    formTitle: 'Nachricht schreiben',
    submit: 'Nachricht senden',
    franchiseHint:
      'Für Franchise-Anfragen nutzen Sie bitte das Bewerbungsformular — dort fragen wir gleich die Angaben ab, die wir für eine Einschätzung brauchen.',
    privacyNote:
      'Ihre Angaben verwenden wir ausschließlich zur Bearbeitung dieser Nachricht. Einzelheiten zu Zweck, Rechtsgrundlage und Speicherdauer stehen in der Datenschutzerklärung.',
    fields: {
      name: 'Name',
      email: 'E-Mail',
      subject: 'Betreff',
      message: 'Nachricht',
      privacy: 'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage einverstanden.',
    },
  },

  thanks: {
    metaTitle: 'Nachricht erhalten | Refuel Bucket',
    metaDescription: 'Ihre Nachricht ist bei Refuel Bucket eingegangen.',
    h1: 'Nachricht erhalten',
    lead: 'Wir haben Ihre Nachricht bekommen und melden uns, sobald wir sie gelesen haben.',
    back: 'Zurück zur Startseite',
  },

  notFound: {
    metaTitle: 'Seite nicht gefunden | Refuel Bucket',
    h1: '404 — Seite nicht gefunden',
    lead: 'Diese Adresse gibt es nicht oder nicht mehr.',
    back: 'Zur Startseite',
    toMenu: 'Zum Menü',
  },

  form: {
    required: 'Pflichtfeld',
    optional: 'optional',
    errorRequired: 'Bitte füllen Sie dieses Feld aus.',
    errorEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    errorPrivacy: 'Ohne diese Einwilligung können wir Ihre Anfrage nicht bearbeiten.',
    notConfigured:
      'Der Formularversand ist noch nicht eingerichtet. Bitte schreiben Sie uns bis dahin direkt per E-Mail.',
  },

  cookie: {
    title: 'Cookies und externe Inhalte',
    body: 'Für den Betrieb der Website ist nur die Speicherung Ihrer Auswahl notwendig. Statistik, Marketing und externe Medien laden wir ausschließlich mit Ihrer Einwilligung. Ihre Auswahl können Sie jederzeit über „Cookie-Einstellungen“ im Fußbereich ändern.',
    necessary: 'Notwendig',
    necessaryNote: 'Immer aktiv. Speichert nur Ihre Auswahl.',
    statistics: 'Statistik',
    statisticsNote: 'Google Analytics 4: zeigt uns, wie die Website genutzt wird.',
    marketing: 'Marketing',
    marketingNote: 'Meta Pixel: misst unsere Anzeigen auf Facebook und Instagram.',
    maps: 'Externe Medien',
    mapsNote: 'Google Maps: lädt Karten von Google (IP-Adresse wird übertragen).',
    accept: 'Alle akzeptieren',
    reject: 'Alle ablehnen',
    save: 'Auswahl speichern',
    settings: 'Cookie-Einstellungen',
    privacyLink: 'Datenschutzerklärung',
  },

  footer: {
    tagline: 'Crispy Chicken, frisch frittiert. Wiesbaden.',
    sections: 'Seiten',
    legal: 'Rechtliches',
    contact: 'Kontakt',
    rights: 'Refuel Bucket. Alle Rechte vorbehalten.',
    impressum: 'Impressum',
    datenschutz: 'Datenschutzerklärung',
    agb: 'AGB',
    accessibility: 'Barrierefreiheit',
  },

  order: {
    title: 'Jetzt bestellen',
    chooseBranch: 'Bei welcher Filiale möchten Sie bestellen?',
    changeBranch: 'Andere Filiale wählen',
    byPhone: 'Telefonisch bestellen & abholen',
    newTab: '(öffnet in neuem Tab)',
    close: 'Schließen',
    soon: 'bald verfügbar',
    meanwhile: 'Bis dahin bestellen bei',
  },

  allergens: {
    'glutenhaltiges-getreide': 'Glutenhaltiges Getreide',
    krebstiere: 'Krebstiere',
    eier: 'Eier',
    fische: 'Fische',
    erdnuesse: 'Erdnüsse',
    sojabohnen: 'Sojabohnen',
    milch: 'Milch',
    schalenfruechte: 'Schalenfrüchte',
    sellerie: 'Sellerie',
    senf: 'Senf',
    sesam: 'Sesamsamen',
    'schwefeldioxid-sulfite': 'Schwefeldioxid und Sulfite',
    lupinen: 'Lupinen',
    weichtiere: 'Weichtiere',
  } satisfies Record<AllergenKey, string>,
};

type Dict = typeof de;

const en: Dict = {
  meta: { locale: 'en_US', htmlLang: 'en' },

  nav: {
    menu: 'Menu',
    locations: 'Locations',
    franchise: 'Franchise',
    about: 'About us',
    careers: 'Careers',
    blog: 'News',
    contact: 'Contact',
    order: 'Order now',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to main content',
    language: 'Language',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
  },

  home: {
    metaTitle: 'Refuel Bucket Wiesbaden | Crispy Chicken & Burgers',
    metaDescription:
      'Crispy fried chicken, burgers and wraps in Wiesbaden — breaded and fried fresh to order, no heat lamps. Mon–Sat 10:30–21:00.',
    h1: 'TASTE THE\nCRUNCH',
    lead: 'Fried after you order. Nothing sitting under a heat lamp.',
    ctaOrder: 'Order now',
    heroPlaces: 'Wiesbaden',
    scrollCue: 'Scroll',
    heroBadges: [
      { icon: '⚡', label: 'Fresh' },
      { icon: '🌱', label: 'Vegan' },
    ],
    ctaMenu: 'View menu',
    marquee: ['FRIED TO ORDER', 'CRISPY CHICKEN', 'VEGAN OPTIONS', 'WIESBADEN'],
    highlightsKicker: 'From the menu',
    highlightsLead: 'What leaves the counter most often.',
    highlightsTitle1: 'Our',
    highlightsTitle2: 'Favourites',
    highlightsAll: 'Full menu',
    whyKicker: '✨ Why Us',
    whyTitle1: 'Why ',
    whyTitle2: 'Refuel Bucket?',
    principles: [
      {
        title: 'Fried to order',
        body: 'We start frying once the order is in. Nothing waits under a heat lamp.',
      },
      {
        title: '100% halal',
        body: 'All our meat is halal certified. No exceptions, and no shared fryer for pork.',
      },
      {
        title: 'Vegan options',
        body: 'The Vegan Wrap is fully plant-based. Every vegan and vegetarian dish is marked on the menu.',
      },
      {
        title: 'Allergens declared',
        body: 'The menu lists allergens per dish and can be filtered by all 14 declarable allergens. The information is currently being checked against our recipes.',
      },
    ],
    orderKicker: 'Order',
    orderTitle: 'Delivery or collection',
    orderLead:
      'We deliver through the platforms below. For collection, calling the branch directly is fastest.',
    locationsKicker: 'Locations',
    locationsTitle1: 'Our',
    locationsTitle2: 'Locations',
    locationsAll: 'All locations',
    franchiseKicker: 'Franchise',
    franchiseTitle: 'Run your own Refuel Bucket',
    franchiseLead:
      'We are awarding franchise locations in Wiesbaden, the Rhine-Main region and other cities in Hesse. Whether you bring restaurant experience or want to invest as a newcomer, we are happy to talk.',
    franchiseCta: 'Franchise information',
    storyKicker: '🍗 Our Story',
    storyTitle1: 'Crispiness is',
    storyTitle2: 'an art.',
    storyP1:
      'At <strong>Refuel Bucket</strong>, we believe fast food should be more than just fast — above all, it must be <strong>exceptionally delicious</strong>.',
    storyP2:
      'Starting in Turkey and now with two branches in Wiesbaden, we bring our passion for the perfect crispy chicken directly to you. Our secret? No compromises on quality.',
    storyBullets: ['Daily fresh ingredients', 'Homemade sauces & marinades', 'Made fresh to order'],
    storySignature: 'Your Refuel Bucket Team',
    imageAlt: {
      counter: 'Refuel Bucket counter with an illuminated menu board and drinks fridges',
      wingsOffer:
        'Wings Classic offer: chicken wings and potato wedges in a Refuel Bucket cup, 6 pieces for €7.90 instead of €10.90',
      naturlichBox: 'Natürlich Box for €4.90: crispy chicken strips and potato wedges in a Refuel Bucket box',
      burgerMeal: 'Crispy chicken burger with cheese, tomato and lettuce, with fries in a Refuel Bucket cup and a cola',
      chickenBucket: 'Crispy fried chicken pieces and potato wedges in a Refuel Bucket cup on a wooden board',
    },
    contactKicker: '✉️ Write to Us',
    contactTitle1: 'Get in ',
    contactTitle2: 'Touch',
    contactVisitLabel: 'Visit Us',
  },

  menu: {
    metaTitle: 'Menu | Refuel Bucket Wiesbaden — Prices & Allergens',
    metaDescription:
      'The full Refuel Bucket Wiesbaden menu: burgers, crispy chicken, pan dishes, pasta, wraps, salads — prices include VAT, allergens shown per dish.',
    h1: 'Menu',
    lead: 'All prices are final prices including VAT. Allergen information is shown with each dish.',
    answerQuestion: 'What does Refuel Bucket serve?',
    answerBody:
      'Refuel Bucket in Wiesbaden serves burgers, crispy chicken, pan dishes, pasta, wraps, salads, starters, sauces and drinks. There are vegan and vegetarian options, and prices run from €0.50 to €17.90.',
    filterLegend: 'Filter by allergen',
    filterHint: 'Dishes containing a selected allergen are hidden.',
    filterReset: 'Clear filters',
    resultCountOne: '1 dish matches your selection',
    resultCountOther: '{n} dishes match your selection',
    tabAll: 'All',
    tabCountOne: '1 dish',
    tabCountOther: '{n} dishes',
    empty: 'No dish matches this selection.',
    price: 'Price',
    priceOnRequest: 'on request',
    fromPrice: 'from {price}',
    sizeNormal: 'Regular',
    sizeLarge: 'Large',
    pdfDownload: 'Menu as PDF',
    pdfHint: 'For printing or sharing (1.1 MB)',
    allergens: 'Allergens',
    allergensNone: 'none of the 14 declarable',
    kcal: 'Energy',
    diet: 'Labelling',
    vatNote: 'All prices include VAT. Delivery platforms may apply different prices and delivery fees.',
    allergenDisclaimer:
      'Allergen information is provisional and is currently being checked against our recipes. If you have an allergy, please ask in the restaurant before ordering.',
    labels: {
      halal: 'halal',
      vegan: 'vegan',
      vegetarisch: 'vegetarian',
      scharf: 'spicy',
      bestseller: 'bestseller',
    },
    categories: {
      burger: 'Burgers',
      'knuspriges-haehnchen': 'Crispy Chicken',
      'pfannen-gerichte': 'Pan Dishes',
      nudeln: 'Pasta',
      wraps: 'Wraps',
      salate: 'Salads',
      vorspeisen: 'Starters',
      sossen: 'Sauces',
      getraenke: 'Drinks',
    },
  },

  locations: {
    metaTitle: 'Locations | Refuel Bucket Wiesbaden-Biebrich and Lili',
    metaDescription:
      'Refuel Bucket in Wiesbaden: our two branches in Biebrich (Äppelallee 69) and in the Lili centre by the main station — addresses, hours and directions.',
    h1: 'Locations',
    lead: 'Our two branches in Wiesbaden: in Biebrich and inside the Lili shopping centre by the main train station.',
    answerQuestion: 'Where is Refuel Bucket in Wiesbaden?',
    answerBody:
      'Refuel Bucket has two branches in Wiesbaden: Äppelallee 69 in Wiesbaden-Biebrich, and inside the Lili shopping centre right at the main train station (Bahnhofsplatz 3). Both are open Monday to Saturday from 10:30 to 21:00 and closed on Sundays.',
    inGermany: 'Germany',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    hours: 'Opening hours',
    closed: 'closed',
    areaServed: 'Delivery area',
    route: 'Get directions',
    detail: 'View branch',
    mainBranch: 'Main branch',
    orderHere: 'Order here',
    writeReview: 'Write a review',
    googleRating: '{rating} ★ on Google – {count} reviews',
    days: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
    },
    dayShort: {
      monday: 'Mon',
      tuesday: 'Tue',
      wednesday: 'Wed',
      thursday: 'Thu',
      friday: 'Fri',
      saturday: 'Sat',
      sunday: 'Sun',
    },
  },

  map: {
    title: 'Map',
    consentTitle: 'Google Maps',
    consentBody:
      'Loading the map connects your browser to Google and transmits your IP address. Details are in the privacy policy.',
    load: 'Load map',
    loadAlways: 'Always load maps',
    openExternal: 'Open in Google Maps instead',
  },

  franchise: {
    metaTitle: 'Franchise | Open a Refuel Bucket location in Hesse',
    metaDescription:
      'Refuel Bucket is awarding franchise locations in Wiesbaden, the Rhine-Main region and Hesse. Concept, process and application at a glance.',
    h1: 'Franchise',
    lead: 'A Refuel Bucket in your city — with our concept, our kitchen and our supply chain.',
    answerQuestion: 'How does a Refuel Bucket franchise work?',
    answerBody:
      'You run your location as an independent business owner, using the Refuel Bucket brand, recipes, kitchen layout and supplier network. We assess the site together, support the build-out and train your team before opening.',
    notAnOffer:
      'This page is general information, not a binding offer. Binding figures on investment, fees and contract terms are provided in person before any agreement is signed.',
    pending: 'on request',
    stepsTitle: 'The process',
    steps: [
      { title: 'First conversation', body: 'We talk about your experience, your region and how you picture the location.' },
      { title: 'Site assessment', body: 'Joint review of position, floor area, footfall and competition.' },
      { title: 'Concept and figures', body: 'You receive the full documentation on investment, fees and contract term.' },
      { title: 'Build-out and training', body: 'Kitchen planning, supplier setup and training for your team before opening.' },
      { title: 'Opening', body: 'Support on site through the first weeks of trading.' },
    ],
    subpages: {
      why: 'Why Refuel Bucket',
      figures: 'Concept & figures',
      apply: 'Application',
      faq: 'FAQ',
    },
    ctaApply: 'Submit a franchise enquiry',
    ctaFigures: 'See concept and figures',
  },

  franchiseWhy: {
    metaTitle: 'Why Refuel Bucket | Become a franchise partner',
    metaDescription:
      'What Refuel Bucket brings as a franchisor: a proven kitchen concept, halal supply chain, compact floor area and hands-on support during build-out.',
    h1: 'Why Refuel Bucket',
    lead: 'What you get from us as a partner — and what you need to bring yourself.',
    weBringTitle: 'What we bring',
    weBring: [
      { title: 'Proven kitchen concept', body: 'Recipes, breading method, frying process and workflows are proven in daily operation across our existing branches.' },
      { title: 'Halal supply chain', body: 'Access to our halal-certified meat suppliers and to our purchasing structure for breading, sauces and packaging.' },
      { title: 'Compact floor area', body: 'The concept is built for small to mid-sized units with a high takeaway share and does not need a large dining room.' },
      { title: 'Build-out and training', body: 'Kitchen planning, supplier setup, training for your team and support through the first weeks after opening.' },
      { title: 'Delivery platforms', body: 'Connection to Lieferando, Uber Eats and Wolt is part of the standard location setup.' },
    ],
    youBringTitle: 'What you bring',
    youBring: [
      'Capital for the investment and the ramp-up period',
      'Willingness to run the location hands-on yourself',
      'Restaurant experience, or readiness to build it during training',
      'Knowledge of your local market and preferred site',
      'German language skills for authorities, staff and suppliers',
    ],
  },

  franchiseFigures: {
    metaTitle: 'Concept & Figures | Refuel Bucket Franchise',
    metaDescription:
      'Investment range, fee structure, contract term and floor area requirements for a Refuel Bucket location.',
    h1: 'Concept & figures',
    lead: 'The key parameters of a location. We quote amounts once they are properly calculated for your region and your unit.',
    tableTitle: 'Key parameters',
    whyPendingTitle: 'Why there are no numbers here',
    whyPendingBody:
      'Investment and ongoing fees depend on floor area, the condition of the unit, the region and the fit-out standard. A blanket figure on a website would be worthless for your decision and dishonest on our side. You receive the full calculation in writing as part of pre-contractual disclosure, before you commit to anything.',
    rows: {
      investment: 'Investment range',
      entryFee: 'Entry fee',
      royalty: 'Ongoing fee',
      marketingFee: 'Marketing contribution',
      term: 'Contract term',
      area: 'Floor area',
      staff: 'Team at opening',
      openingTime: 'Lead time to opening',
    },
  },

  franchiseApply: {
    metaTitle: 'Franchise application | Refuel Bucket',
    metaDescription:
      'Send a franchise enquiry to Refuel Bucket: your details, preferred region, experience and investment capacity.',
    h1: 'Franchise application',
    lead: 'The more concrete your answers, the faster we can tell whether your region and your plan are a fit.',
    formTitle: 'Your enquiry',
    submit: 'Send enquiry',
    privacyNote:
      'We use your details solely to process this franchise enquiry. Purpose, legal basis and retention period are set out in the privacy policy.',
    fields: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      city: 'Preferred region or city',
      experience: 'Restaurant experience',
      capital: 'Available capital',
      message: 'Message',
      privacy: 'I have read the privacy policy and consent to my details being processed to handle this enquiry.',
    },
    experienceOptions: {
      none: 'None',
      some: 'Experience as an employee',
      owner: 'Have run my own business',
    },
  },

  franchiseFaq: {
    metaTitle: 'Franchise FAQ | Refuel Bucket',
    metaDescription:
      'Answers to the most common questions about the Refuel Bucket franchise: regions, experience, process, contract term and costs.',
    h1: 'Franchise FAQ',
    lead: 'If your question is not answered here, ask it directly through the application form.',
  },

  about: {
    metaTitle: 'About us | Refuel Bucket — from İzmir to Wiesbaden',
    metaDescription:
      'Refuel Bucket started in İzmir and now runs two branches in Wiesbaden. What the concept is built on and how we work.',
    h1: 'About us',
    lead: 'From İzmir to Wiesbaden — with the same standard for the breading.',
    answerQuestion: 'Who is behind Refuel Bucket?',
    answerBody:
      'Refuel Bucket is a fast food brand that started in Turkey with three locations and now runs its first two German branches, both in Wiesbaden. The concept is built around halal fried chicken, prepared fresh to order.',
    sections: [
      {
        title: 'Starting out in Turkey',
        body: 'Refuel Bucket began in Turkey and operates in three cities there: İstanbul, İzmir and Manisa. From the start the concept was built around fried chicken that only goes into the fryer once the order is placed.',
      },
      {
        title: 'The move to Wiesbaden',
        body: 'Our first two German branches, equally weighted, are at Äppelallee 69 in Wiesbaden-Biebrich and inside the Lili shopping centre by the main train station. Recipes, breading method and workflows are the same as in Turkey; suppliers and certification have been moved onto the German market.',
      },
      {
        title: 'How we cook',
        body: 'We bread in house and fry to order. At peak times that costs a few extra minutes, but it is the reason the coating still cracks when you cut into it. Sauces and marinades are made in house.',
      },
      {
        title: 'Halal',
        body: 'All our meat is halal certified. We do not handle pork and we do not run a separate, uncertified line. If you order from us, you do not have to ask.',
      },
    ],
  },

  careers: {
    metaTitle: 'Careers | Jobs at Refuel Bucket Wiesbaden',
    metaDescription:
      'Working at Refuel Bucket in Wiesbaden: kitchen, counter and shift lead roles. Speculative applications are always welcome.',
    h1: 'Careers',
    lead: 'We hire for kitchen, counter and shift lead roles at our Wiesbaden location.',
    openingsTitle: 'Open positions',
    noOpenings:
      'No position is publicly advertised at the moment. We still read speculative applications — tell us briefly which area and what hours you are looking for.',
    applyCta: 'Send a speculative application',
    whatWeOfferTitle: 'What to expect',
    whatWeOffer: [
      'Training on every station, including without prior experience',
      'Fixed shift schedules rather than short-notice changes',
      'Closed on Sundays',
      'Staff meals during your shift',
    ],
  },

  blog: {
    metaTitle: 'News | Refuel Bucket Wiesbaden',
    metaDescription:
      'News from Refuel Bucket: halal fast food in Wiesbaden, our kitchen and the franchise concept.',
    h1: 'News',
    lead: 'Posts about our kitchen, the Wiesbaden location and the franchise concept.',
    readMore: 'Read post',
    published: 'Published',
    updated: 'Updated',
    empty: 'No post has been published in this language yet.',
    backToIndex: 'All posts',
    faqTitle: 'Frequently asked questions',
    onThisPage: 'On this page',
  },

  contact: {
    metaTitle: 'Contact | Refuel Bucket Wiesbaden',
    metaDescription:
      'Contact Refuel Bucket Wiesbaden: phone, email and addresses for both our branches (Biebrich and Lili), plus a form for enquiries and feedback.',
    h1: 'Contact',
    lead: 'Questions about orders, catering, or feedback on a visit — write to us.',
    directTitle: 'Direct contact',
    formTitle: 'Write a message',
    submit: 'Send message',
    franchiseHint:
      'For franchise enquiries please use the application form — it asks for the details we need to give you a useful answer.',
    privacyNote:
      'We use your details only to handle this message. Purpose, legal basis and retention period are set out in the privacy policy.',
    fields: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      privacy: 'I have read the privacy policy and consent to my details being processed to handle my enquiry.',
    },
  },

  thanks: {
    metaTitle: 'Message received | Refuel Bucket',
    metaDescription: 'Your message has reached Refuel Bucket.',
    h1: 'Message received',
    lead: 'We have your message and will get back to you once we have read it.',
    back: 'Back to home',
  },

  notFound: {
    metaTitle: 'Page not found | Refuel Bucket',
    h1: '404 — Page not found',
    lead: 'This address does not exist, or no longer does.',
    back: 'Go to home',
    toMenu: 'Go to menu',
  },

  form: {
    required: 'Required',
    optional: 'optional',
    errorRequired: 'Please fill in this field.',
    errorEmail: 'Please enter a valid email address.',
    errorPrivacy: 'We cannot process your enquiry without this consent.',
    notConfigured:
      'Form submission is not set up yet. Please email us directly in the meantime.',
  },

  cookie: {
    title: 'Cookies and external content',
    body: 'Running the site only requires storing your choice. Statistics, marketing and external media load only with your consent. You can change your choice at any time via “Cookie settings” in the footer.',
    necessary: 'Necessary',
    necessaryNote: 'Always active. Stores only your choice.',
    statistics: 'Statistics',
    statisticsNote: 'Google Analytics 4: shows us how the website is used.',
    marketing: 'Marketing',
    marketingNote: 'Meta Pixel: measures our ads on Facebook and Instagram.',
    maps: 'External media',
    mapsNote: 'Google Maps: loads maps from Google (your IP address is transmitted).',
    accept: 'Accept all',
    reject: 'Reject all',
    save: 'Save selection',
    settings: 'Cookie settings',
    privacyLink: 'Privacy policy',
  },

  footer: {
    tagline: 'Crispy chicken, fried to order. Wiesbaden.',
    sections: 'Pages',
    legal: 'Legal',
    contact: 'Contact',
    rights: 'Refuel Bucket. All rights reserved.',
    impressum: 'Impressum',
    datenschutz: 'Privacy policy',
    agb: 'Terms',
    accessibility: 'Accessibility',
  },

  order: {
    title: 'Order now',
    chooseBranch: 'Which branch would you like to order from?',
    changeBranch: 'Choose another branch',
    byPhone: 'Order by phone & collect',
    newTab: '(opens in a new tab)',
    close: 'Close',
    soon: 'coming soon',
    meanwhile: 'Until then, order from',
  },

  allergens: {
    'glutenhaltiges-getreide': 'Cereals containing gluten',
    krebstiere: 'Crustaceans',
    eier: 'Eggs',
    fische: 'Fish',
    erdnuesse: 'Peanuts',
    sojabohnen: 'Soybeans',
    milch: 'Milk',
    schalenfruechte: 'Nuts',
    sellerie: 'Celery',
    senf: 'Mustard',
    sesam: 'Sesame seeds',
    'schwefeldioxid-sulfite': 'Sulphur dioxide and sulphites',
    lupinen: 'Lupin',
    weichtiere: 'Molluscs',
  },
};

const tr: Dict = {
  meta: { locale: 'tr_TR', htmlLang: 'tr' },

  nav: {
    menu: 'Menü',
    locations: 'Şubeler',
    franchise: 'Franchise',
    about: 'Hakkımızda',
    careers: 'Kariyer',
    blog: 'Güncel',
    contact: 'İletişim',
    order: 'Sipariş ver',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
    skipToContent: 'Ana içeriğe geç',
    language: 'Dil',
    breadcrumb: 'Sayfa yolu',
    home: 'Ana sayfa',
  },

  home: {
    metaTitle: 'Refuel Bucket Wiesbaden | Çıtır Tavuk ve Burger',
    metaDescription:
      'Wiesbaden’da çıtır kızarmış tavuk, burger ve wrap — sipariş üzerine taze panelenip kızartılır, ısıtıcı lamba yok. Pzt–Cmt 10:30–21:00.',
    h1: 'TASTE THE\nCRUNCH',
    lead: 'Sipariş verildikten sonra kızartılır. Isıtıcı lamba altında bekleyen yemek yok.',
    ctaOrder: 'Sipariş ver',
    heroPlaces: 'Wiesbaden',
    scrollCue: 'Kaydır',
    heroBadges: [
      { icon: '⚡', label: 'Taze' },
      { icon: '🌱', label: 'Vegan' },
    ],
    ctaMenu: 'Menüyü gör',
    marquee: [
      'SİPARİŞ ÜZERİNE KIZARTILIR',
      'ÇITIR TAVUK',
      'VEGAN SEÇENEK',
      'WIESBADEN',
    ],
    highlightsKicker: 'Menüden',
    highlightsLead: 'Tezgâhtan en çok çıkanlar.',
    highlightsTitle1: 'Öne',
    highlightsTitle2: 'Çıkanlar',
    highlightsAll: 'Tüm menü',
    whyKicker: '✨ Neden Biz',
    whyTitle1: 'Neden ',
    whyTitle2: 'Refuel Bucket?',
    principles: [
      {
        title: 'Sipariş üzerine kızartma',
        body: 'Kızartmaya sipariş geldikten sonra başlıyoruz. Hiçbir şey ısıtıcı lambanın altında beklemiyor.',
      },
      {
        title: '%100 helal',
        body: 'Tüm etimiz helal sertifikalı. İstisna yok, domuz eti için ortak fritöz yok.',
      },
      {
        title: 'Vegan seçenek',
        body: 'Vegan Wrap tamamen bitkisel. Vegan ve vejetaryen ürünlerin hepsi menüde işaretli.',
      },
      {
        title: 'Alerjen bildirimi',
        body: 'Menüde her ürünün alerjenleri yer alıyor ve 14 zorunlu alerjenin tamamına göre filtrelenebiliyor. Bilgiler şu anda reçetelerle karşılaştırılarak doğrulanıyor.',
      },
    ],
    orderKicker: 'Sipariş',
    orderTitle: 'Adrese teslim veya gel-al',
    orderLead:
      'Aşağıdaki platformlar üzerinden teslimat yapıyoruz. Gel-al için şubeyi doğrudan aramak en hızlısı.',
    locationsKicker: 'Şubeler',
    locationsTitle1: 'Bizi',
    locationsTitle2: 'Bul',
    locationsAll: 'Tüm şubeler',
    franchiseKicker: 'Franchise',
    franchiseTitle: 'Kendi Refuel Bucket şubenizi işletin',
    franchiseLead:
      'Wiesbaden, Rhein-Main bölgesi ve Hessen’deki diğer şehirler için franchise veriyoruz. Gastronomi deneyiminiz olsun ya da yatırımcı olarak girin, konuşmaktan memnuniyet duyarız.',
    franchiseCta: 'Franchise bilgileri',
    storyKicker: '🍗 Hikayemiz',
    storyTitle1: 'Çıtırlık',
    storyTitle2: 'bir sanattır.',
    storyP1:
      '<strong>Refuel Bucket</strong> olarak, fast food\'un sadece hızlı olmaktan öteye geçmesi gerektiğine inanıyoruz — her şeyden önce <strong>olağanüstü lezzetli</strong> olmalı.',
    storyP2:
      'Türkiye\'de başlayan ve şimdi Wiesbaden\'da iki şubeye uzanan yolculuğumuzda, mükemmel çıtır tavuk tutkumuzu doğrudan size getiriyoruz. Sırrımız mı? Kaliteden asla ödün vermemek.',
    storyBullets: ['Günlük taze malzemeler', 'Ev yapımı soslar ve marinasyon', 'Sipariş üzerine taze hazırlanır'],
    storySignature: 'Refuel Bucket Ekibiniz',
    imageAlt: {
      counter: 'Aydınlatmalı menü panosu ve içecek dolaplarıyla Refuel Bucket tezgâhı',
      wingsOffer:
        'Wings Classic kampanyası: Refuel Bucket kovasında tavuk kanatları ve elma dilim patates, 10,90 € yerine 6 adet 7,90 €',
      naturlichBox: '4,90 € Natürlich Box: Refuel Bucket kutusunda çıtır tavuk şeritleri ve elma dilim patates',
      burgerMeal: 'Peynir, domates ve marullu çıtır tavuk burger; yanında Refuel Bucket kovasında patates kızartması ve kola',
      chickenBucket: 'Ahşap tahta üzerinde Refuel Bucket kovasında çıtır kızarmış tavuk parçaları ve elma dilim patates',
    },
    contactKicker: '✉️ Bize Yazın',
    contactTitle1: 'İletişime ',
    contactTitle2: 'Geçin',
    contactVisitLabel: 'Bizi Ziyaret Edin',
  },

  menu: {
    metaTitle: 'Menü | Refuel Bucket Wiesbaden — Fiyatlar ve Alerjenler',
    metaDescription:
      'Refuel Bucket Wiesbaden’ın tam menüsü: burger, çıtır tavuk, tava yemekleri, makarna, wrap, salata — KDV dahil fiyatlar ve ürün bazında alerjen bilgisi.',
    h1: 'Menü',
    lead: 'Tüm fiyatlar KDV dahil nihai fiyatlardır. Alerjen bilgileri her ürünün altında yer alır.',
    answerQuestion: 'Refuel Bucket’ta ne var?',
    answerBody:
      'Wiesbaden’daki Refuel Bucket burger, çıtır tavuk, tava yemekleri, makarna, wrap, salata, başlangıçlar, soslar ve içecekler sunuyor. Vegan ve vejetaryen seçenekler mevcut, fiyatlar 0,50 € ile 17,90 € arasında.',
    filterLegend: 'Alerjene göre filtrele',
    filterHint: 'Seçtiğiniz alerjeni içeren ürünler gizlenir.',
    filterReset: 'Filtreleri temizle',
    resultCountOne: 'Seçimle 1 ürün eşleşiyor',
    resultCountOther: 'Seçimle {n} ürün eşleşiyor',
    tabAll: 'Tümü',
    tabCountOne: '1 ürün',
    tabCountOther: '{n} ürün',
    empty: 'Bu seçimle eşleşen ürün yok.',
    price: 'Fiyat',
    priceOnRequest: 'talep üzerine',
    fromPrice: '{price}\'den itibaren',
    sizeNormal: 'Normal',
    sizeLarge: 'Büyük',
    pdfDownload: 'Menüyü PDF olarak indir',
    pdfHint: 'Yazdırmak veya paylaşmak için (1,1 MB)',
    allergens: 'Alerjenler',
    allergensNone: '14 zorunlu alerjenden hiçbiri',
    kcal: 'Enerji',
    diet: 'Etiket',
    vatNote: 'Tüm fiyatlara KDV dahildir. Teslimat platformlarında farklı fiyat ve teslimat ücreti uygulanabilir.',
    allergenDisclaimer:
      'Alerjen bilgileri ön bilgidir ve reçetelerle karşılaştırılarak doğrulanmaktadır. Alerjiniz varsa lütfen sipariş öncesi restorana danışın.',
    labels: {
      halal: 'helal',
      vegan: 'vegan',
      vegetarisch: 'vejetaryen',
      scharf: 'acılı',
      bestseller: 'çok satan',
    },
    categories: {
      burger: 'Burger',
      'knuspriges-haehnchen': 'Çıtır Tavuk',
      'pfannen-gerichte': 'Tava Yemekleri',
      nudeln: 'Makarna',
      wraps: 'Wrap',
      salate: 'Salatalar',
      vorspeisen: 'Başlangıçlar',
      sossen: 'Soslar',
      getraenke: 'İçecekler',
    },
  },

  locations: {
    metaTitle: 'Şubeler | Refuel Bucket Wiesbaden-Biebrich ve Lili',
    metaDescription:
      'Wiesbaden’da Refuel Bucket: Biebrich (Äppelallee 69) ve Hauptbahnhof’taki Lili AVM şubelerimiz — adres, çalışma saatleri ve yol tarifi.',
    h1: 'Şubeler',
    lead: 'Wiesbaden’daki iki şubemiz: Biebrich’te ve Hauptbahnhof’taki Lili alışveriş merkezinde.',
    answerQuestion: 'Wiesbaden’da Refuel Bucket nerede?',
    answerBody:
      'Refuel Bucket’ın Wiesbaden’da iki şubesi var: Wiesbaden-Biebrich’teki Äppelallee 69 ve tren garının hemen yanındaki Lili alışveriş merkezi içinde (Bahnhofsplatz 3). Her ikisi de Pazartesi–Cumartesi 10:30–21:00 arası açık, pazar günleri kapalı.',
    inGermany: 'Almanya',
    address: 'Adres',
    phone: 'Telefon',
    email: 'E-posta',
    hours: 'Çalışma saatleri',
    closed: 'kapalı',
    areaServed: 'Teslimat bölgesi',
    route: 'Yol tarifi',
    detail: 'Şubeye git',
    mainBranch: 'Merkez şube',
    orderHere: 'Buradan sipariş ver',
    writeReview: 'Yorum yaz',
    googleRating: "Google'da {rating} ★ – {count} yorum",
    days: {
      monday: 'Pazartesi',
      tuesday: 'Salı',
      wednesday: 'Çarşamba',
      thursday: 'Perşembe',
      friday: 'Cuma',
      saturday: 'Cumartesi',
      sunday: 'Pazar',
    },
    dayShort: {
      monday: 'Pzt',
      tuesday: 'Sal',
      wednesday: 'Çar',
      thursday: 'Per',
      friday: 'Cum',
      saturday: 'Cmt',
      sunday: 'Paz',
    },
  },

  map: {
    title: 'Harita',
    consentTitle: 'Google Maps haritası',
    consentBody:
      'Haritayı yüklediğinizde tarayıcınız Google’a bağlanır ve IP adresiniz aktarılır. Ayrıntılar gizlilik politikasında.',
    load: 'Haritayı yükle',
    loadAlways: 'Haritaları her zaman yükle',
    openExternal: 'Bunun yerine Google Maps’te aç',
  },

  franchise: {
    metaTitle: 'Franchise | Hessen’de Refuel Bucket şubesi açın',
    metaDescription:
      'Refuel Bucket, Wiesbaden, Rhein-Main bölgesi ve Hessen’de franchise veriyor. Konsept, süreç ve başvuru bir arada.',
    h1: 'Franchise',
    lead: 'Şehrinizde bir Refuel Bucket — konseptimiz, mutfağımız ve tedarik yapımızla.',
    answerQuestion: 'Refuel Bucket franchise nasıl işliyor?',
    answerBody:
      'Şubenizi bağımsız bir işletmeci olarak siz yönetirsiniz; Refuel Bucket markasını, reçetelerini, mutfak kurgusunu ve tedarikçi ağını kullanırsınız. Lokasyonu birlikte değerlendirir, kuruluma eşlik eder ve açılıştan önce ekibinizi eğitiriz.',
    notAnOffer:
      'Bu sayfa genel bilgilendirmedir, bağlayıcı bir teklif değildir. Yatırım, ücretler ve sözleşme koşullarına dair bağlayıcı bilgiler sözleşme öncesinde yüz yüze paylaşılır.',
    pending: 'talep üzerine',
    stepsTitle: 'Süreç',
    steps: [
      { title: 'İlk görüşme', body: 'Deneyiminizi, bölgenizi ve lokasyonu nasıl hayal ettiğinizi konuşuruz.' },
      { title: 'Lokasyon değerlendirmesi', body: 'Konum, alan, yaya sirkülasyonu ve rekabetin birlikte incelenmesi.' },
      { title: 'Konsept ve rakamlar', body: 'Yatırım, ücretler ve sözleşme süresine dair tüm belgeleri alırsınız.' },
      { title: 'Kurulum ve eğitim', body: 'Mutfak planlaması, tedarikçi bağlantısı ve açılış öncesi ekip eğitimi.' },
      { title: 'Açılış', body: 'İşletmenin ilk haftalarında yerinde destek.' },
    ],
    subpages: {
      why: 'Neden Refuel Bucket',
      figures: 'Konsept ve rakamlar',
      apply: 'Başvuru',
      faq: 'Sık sorulanlar',
    },
    ctaApply: 'Franchise başvurusu yap',
    ctaFigures: 'Konsept ve rakamları gör',
  },

  franchiseWhy: {
    metaTitle: 'Neden Refuel Bucket | Franchise partneri olun',
    metaDescription:
      'Refuel Bucket’ın franchise veren taraf olarak sunduğu: kanıtlanmış mutfak konsepti, helal tedarik zinciri, kompakt alan ihtiyacı ve kurulum desteği.',
    h1: 'Neden Refuel Bucket',
    lead: 'Partner olarak bizden ne alırsınız — ve kendiniz ne getirmeniz gerekir.',
    weBringTitle: 'Bizim getirdiklerimiz',
    weBring: [
      { title: 'Kanıtlanmış mutfak konsepti', body: 'Reçeteler, pane yöntemi, kızartma süreci ve iş akışları mevcut şubelerimizde günlük işletmede sınanmış durumda.' },
      { title: 'Helal tedarik zinciri', body: 'Helal sertifikalı et tedarikçilerimize ve pane, sos, ambalaj için satın alma yapımıza erişim.' },
      { title: 'Kompakt alan ihtiyacı', body: 'Konsept, paket servis ağırlıklı küçük ve orta ölçekli alanlar için kurgulandı; büyük bir salon gerektirmiyor.' },
      { title: 'Kurulum ve eğitim', body: 'Mutfak planlaması, tedarikçi bağlantısı, ekip eğitimi ve açılış sonrası ilk haftalarda destek.' },
      { title: 'Teslimat platformları', body: 'Lieferando, Uber Eats ve Wolt bağlantısı standart lokasyon kurulumunun parçası.' },
    ],
    youBringTitle: 'Sizin getirdikleriniz',
    youBring: [
      'Yatırım ve başlangıç dönemi için özkaynak',
      'Şubeyi bizzat işletme isteği',
      'Gastronomi deneyimi veya eğitimde bunu edinme isteği',
      'Yerel pazarınıza ve hedef lokasyonunuza hâkimiyet',
      'Resmî kurumlar, personel ve tedarikçiler için Almanca bilgisi',
    ],
  },

  franchiseFigures: {
    metaTitle: 'Konsept ve Rakamlar | Refuel Bucket Franchise',
    metaDescription:
      'Bir Refuel Bucket şubesinin yatırım aralığı, ücret yapısı, sözleşme süresi ve alan ihtiyacı.',
    h1: 'Konsept ve rakamlar',
    lead: 'Bir şubenin temel parametreleri. Tutarları, bölgeniz ve alanınız için sağlıklı hesaplandığında paylaşıyoruz.',
    tableTitle: 'Temel parametreler',
    whyPendingTitle: 'Burada neden rakam yok',
    whyPendingBody:
      'Yatırım ve düzenli ücretler alana, mekânın durumuna, bölgeye ve tadilat seviyesine bağlı. Web sitesinde verilecek tek bir toptan rakam sizin karar süreciniz için değersiz, bizim açımızdan da ciddiyetsiz olurdu. Tam hesabı, herhangi bir bağlayıcılık doğmadan önce sözleşme öncesi bilgilendirme kapsamında yazılı olarak alırsınız.',
    rows: {
      investment: 'Yatırım aralığı',
      entryFee: 'Giriş bedeli',
      royalty: 'Düzenli ücret',
      marketingFee: 'Pazarlama katkısı',
      term: 'Sözleşme süresi',
      area: 'Alan ihtiyacı',
      staff: 'Açılış ekibi',
      openingTime: 'Açılışa kadar süre',
    },
  },

  franchiseApply: {
    metaTitle: 'Franchise başvurusu | Refuel Bucket',
    metaDescription:
      'Refuel Bucket’a franchise başvurusu: kişisel bilgiler, hedef bölge, deneyim ve yatırım kapasitesi.',
    h1: 'Franchise başvurusu',
    lead: 'Verdiğiniz bilgiler ne kadar somutsa, bölgenizin ve planınızın uyup uymadığını o kadar hızlı değerlendirebiliriz.',
    formTitle: 'Başvurunuz',
    submit: 'Başvuruyu gönder',
    privacyNote:
      'Verdiğiniz bilgileri yalnızca bu franchise başvurusunu değerlendirmek için kullanırız. Amaç, hukuki dayanak ve saklama süresi gizlilik politikasında yer alır.',
    fields: {
      name: 'Ad Soyad',
      email: 'E-posta',
      phone: 'Telefon',
      city: 'Hedef bölge veya şehir',
      experience: 'Gastronomi deneyimi',
      capital: 'Kullanılabilir özkaynak',
      message: 'Mesaj',
      privacy: 'Gizlilik politikasını okudum ve bilgilerimin bu başvurunun değerlendirilmesi için işlenmesini kabul ediyorum.',
    },
    experienceOptions: {
      none: 'Yok',
      some: 'Çalışan olarak deneyim',
      owner: 'Kendi işletmemi yönettim',
    },
  },

  franchiseFaq: {
    metaTitle: 'Franchise SSS | Refuel Bucket',
    metaDescription:
      'Refuel Bucket franchise hakkında en sık sorulan sorular: bölgeler, deneyim, süreç, sözleşme süresi ve maliyetler.',
    h1: 'Franchise hakkında sık sorulan sorular',
    lead: 'Sorunuzun yanıtı burada yoksa, doğrudan başvuru formundan iletin.',
  },

  about: {
    metaTitle: 'Hakkımızda | Refuel Bucket — İzmir’den Wiesbaden’a',
    metaDescription:
      'Refuel Bucket İzmir’de başladı, artık Wiesbaden’da iki şube işletiyor. Konseptin dayandığı şeyler ve çalışma biçimimiz.',
    h1: 'Hakkımızda',
    lead: 'İzmir’den Wiesbaden’a — panede aynı standartla.',
    answerQuestion: 'Refuel Bucket’ın arkasında kim var?',
    answerBody:
      'Refuel Bucket, Türkiye’de üç şehirde başlayan ve Almanya’daki ilk iki şubesini Wiesbaden’da işleten bir fast food markası. Konsept, sipariş üzerine taze hazırlanan helal kızarmış tavuk üzerine kurulu.',
    sections: [
      {
        title: 'Türkiye’deki başlangıç',
        body: 'Refuel Bucket Türkiye’de doğdu ve orada üç şehirde hizmet veriyor: İstanbul, İzmir ve Manisa. Konsept baştan beri, ancak sipariş verildikten sonra fritöze giren kızarmış tavuk üzerine kuruldu.',
      },
      {
        title: 'Wiesbaden adımı',
        body: 'Almanya’daki ilk iki şubemiz, eşit ağırlıkta, Wiesbaden-Biebrich’te Äppelallee 69 adresinde ve Hauptbahnhof’taki Lili alışveriş merkezinde. Reçeteler, pane yöntemi ve iş akışları Türkiye’dekiyle aynı; tedarikçiler ve sertifikalar Alman pazarına göre yeniden kuruldu.',
      },
      {
        title: 'Nasıl pişiriyoruz',
        body: 'Paneyi kendimiz hazırlıyor, siparişten sonra kızartıyoruz. Yoğun saatlerde birkaç dakika daha uzun sürüyor ama panenin kestiğinizde hâlâ çıtırdamasının sebebi bu. Sosları ve marinasyonu kendimiz yapıyoruz.',
      },
      {
        title: 'Helal',
        body: 'Tüm etimiz helal sertifikalı. Domuz eti işlemiyoruz ve ayrı, sertifikasız bir hat yürütmüyoruz. Bizden sipariş veren birinin sormasına gerek yok.',
      },
    ],
  },

  careers: {
    metaTitle: 'Kariyer | Refuel Bucket Wiesbaden iş ilanları',
    metaDescription:
      'Wiesbaden’daki Refuel Bucket’ta çalışmak: mutfak, tezgâh ve vardiya sorumluluğu. Açık başvurular her zaman değerlendirilir.',
    h1: 'Kariyer',
    lead: 'Wiesbaden şubemizde mutfak, tezgâh ve vardiya sorumlusu pozisyonları için ekip arıyoruz.',
    openingsTitle: 'Açık pozisyonlar',
    noOpenings:
      'Şu anda ilan edilmiş açık pozisyon yok. Yine de açık başvuruları okuyoruz — hangi alanda ve hangi çalışma düzeniyle ilgilendiğinizi kısaca yazın.',
    applyCta: 'Açık başvuru gönder',
    whatWeOfferTitle: 'Sizi ne bekliyor',
    whatWeOffer: [
      'Deneyiminiz olmasa da her istasyonda eğitim',
      'Son dakika değişiklikleri yerine sabit vardiya planı',
      'Pazar günleri kapalı',
      'Vardiya boyunca personel yemeği',
    ],
  },

  blog: {
    metaTitle: 'Güncel | Refuel Bucket Wiesbaden',
    metaDescription:
      'Refuel Bucket’tan haberler: Wiesbaden’da helal fast food, mutfağımız ve franchise konsepti.',
    h1: 'Güncel',
    lead: 'Mutfağımız, Wiesbaden şubesi ve franchise konsepti üzerine yazılar.',
    readMore: 'Yazıyı oku',
    published: 'Yayınlandı',
    updated: 'Güncellendi',
    empty: 'Bu dilde henüz yayınlanmış yazı yok.',
    backToIndex: 'Tüm yazılar',
    faqTitle: 'Sık sorulan sorular',
    onThisPage: 'Bu sayfada',
  },

  contact: {
    metaTitle: 'İletişim | Refuel Bucket Wiesbaden',
    metaDescription:
      'Refuel Bucket Wiesbaden iletişim: telefon, e-posta ve iki şubemizin (Biebrich ve Lili) adresleri; ayrıca soru ve geri bildirim formu.',
    h1: 'İletişim',
    lead: 'Sipariş, catering veya ziyaretinizle ilgili geri bildirim — bize yazın.',
    directTitle: 'Doğrudan iletişim',
    formTitle: 'Mesaj yazın',
    submit: 'Mesajı gönder',
    franchiseHint:
      'Franchise talepleri için lütfen başvuru formunu kullanın — orada size sağlıklı yanıt verebilmemiz için gereken bilgileri soruyoruz.',
    privacyNote:
      'Bilgilerinizi yalnızca bu mesajı işlemek için kullanıyoruz. Amaç, hukuki dayanak ve saklama süresi Gizlilik Politikası’nda belirtilmiştir.',
    fields: {
      name: 'Ad Soyad',
      email: 'E-posta',
      subject: 'Konu',
      message: 'Mesaj',
      privacy: 'Gizlilik politikasını okudum ve bilgilerimin talebimin değerlendirilmesi için işlenmesini kabul ediyorum.',
    },
  },

  thanks: {
    metaTitle: 'Mesajınız alındı | Refuel Bucket',
    metaDescription: 'Mesajınız Refuel Bucket’a ulaştı.',
    h1: 'Mesajınız alındı',
    lead: 'Mesajınız bize ulaştı, okuduğumuzda size döneceğiz.',
    back: 'Ana sayfaya dön',
  },

  notFound: {
    metaTitle: 'Sayfa bulunamadı | Refuel Bucket',
    h1: '404 — Sayfa bulunamadı',
    lead: 'Bu adres yok ya da artık yok.',
    back: 'Ana sayfaya git',
    toMenu: 'Menüye git',
  },

  form: {
    required: 'Zorunlu alan',
    optional: 'isteğe bağlı',
    errorRequired: 'Lütfen bu alanı doldurun.',
    errorEmail: 'Lütfen geçerli bir e-posta adresi girin.',
    errorPrivacy: 'Bu onay olmadan talebinizi işleme alamayız.',
    notConfigured:
      'Form gönderimi henüz kurulmadı. O zamana kadar lütfen doğrudan e-posta ile yazın.',
  },

  cookie: {
    title: 'Çerezler ve harici içerik',
    body: 'Sitenin çalışması için yalnızca seçiminizin saklanması gerekir. İstatistik, pazarlama ve harici medya yalnızca onayınızla yüklenir. Seçiminizi istediğiniz zaman sayfa altındaki “Çerez ayarları” bağlantısından değiştirebilirsiniz.',
    necessary: 'Zorunlu',
    necessaryNote: 'Her zaman etkin. Yalnızca seçiminizi saklar.',
    statistics: 'İstatistik',
    statisticsNote: 'Google Analytics 4: sitenin nasıl kullanıldığını ölçer.',
    marketing: 'Pazarlama',
    marketingNote: 'Meta Pixel: Facebook ve Instagram reklamlarımızı ölçer.',
    maps: 'Harici medya',
    mapsNote: 'Google Maps: haritaları Google’dan yükler (IP adresiniz aktarılır).',
    accept: 'Tümünü kabul et',
    reject: 'Tümünü reddet',
    save: 'Seçimi kaydet',
    settings: 'Çerez ayarları',
    privacyLink: 'Gizlilik politikası',
  },

  footer: {
    tagline: 'Çıtır tavuk, sipariş üzerine kızartılır. Wiesbaden.',
    sections: 'Sayfalar',
    legal: 'Yasal',
    contact: 'İletişim',
    rights: 'Refuel Bucket. Tüm hakları saklıdır.',
    impressum: 'Impressum',
    datenschutz: 'Gizlilik politikası',
    agb: 'Koşullar',
    accessibility: 'Erişilebilirlik',
  },

  order: {
    title: 'Sipariş ver',
    chooseBranch: 'Hangi şubeden sipariş vermek istersiniz?',
    changeBranch: 'Başka şube seç',
    byPhone: 'Telefonla sipariş ver, gel al',
    newTab: '(yeni sekmede açılır)',
    close: 'Kapat',
    soon: 'yakında',
    meanwhile: 'O zamana kadar sipariş için:',
  },

  allergens: {
    'glutenhaltiges-getreide': 'Glutenli tahıllar',
    krebstiere: 'Kabuklular',
    eier: 'Yumurta',
    fische: 'Balık',
    erdnuesse: 'Yer fıstığı',
    sojabohnen: 'Soya',
    milch: 'Süt',
    schalenfruechte: 'Sert kabuklu yemişler',
    sellerie: 'Kereviz',
    senf: 'Hardal',
    sesam: 'Susam',
    'schwefeldioxid-sulfite': 'Kükürt dioksit ve sülfitler',
    lupinen: 'Acı bakla',
    weichtiere: 'Yumuşakçalar',
  },
};

export const ui: Record<Lang, Dict> = { de, en, tr };

export function useTranslations(lang: Lang): Dict {
  return ui[lang];
}
