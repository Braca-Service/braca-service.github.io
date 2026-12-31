// Single source of truth for business/contact data shown across the site.
// The JSON-LD structured data (src/lib/structuredData.ts) and the
// prerendered HTML pages are generated from this file at build time.

export const siteUrl = "https://bracaservice.ch/";

export const business = {
  name: "Braca Service Luzern",
  phoneDisplay: "+41 76 401 88 42",
  phoneShort: "076 401 88 42", // for buttons, where space is tight
  phoneHref: "+41764018842",
  email: "bracaservice@sunrise.ch",
  streetAddress: "Luzernerstrasse 117",
  postalCode: "6014",
  locality: "Luzern",
  region: "LU",
  country: "Schweiz",
  // The shop's Google Maps entry. The two links below carry its place ID.
  mapsLink: "https://maps.app.goo.gl/9pyFFFczcqGaLPuk9",
  routeLink:
    "https://www.google.com/maps/dir/?api=1&destination=Braca+Service%2C+Luzernerstrasse+117%2C+6014+Luzern&destination_place_id=ChIJ3zuO_Dj7j0cRKRPg-x3sejM",
  reviewLink: "https://search.google.com/local/writereview?placeid=ChIJ3zuO_Dj7j0cRKRPg-x3sejM",
  latitude: 47.0504,
  longitude: 8.2692,
};

// Weekdays use JavaScript numbering (0 = Sunday). An empty periods list means closed.
export type OpeningHoursGroup = {
  label: string;
  short: string;
  days: number[];
  periods: [open: string, close: string][];
};

export const openingHours: OpeningHoursGroup[] = [
  { label: "Montag", short: "Mo", days: [1], periods: [] },
  { label: "Dienstag – Freitag", short: "Di – Fr", days: [2, 3, 4, 5], periods: [["08:00", "12:00"], ["13:00", "17:00"]] },
  { label: "Samstag", short: "Sa", days: [6], periods: [["08:00", "14:00"]] },
  { label: "Sonntag", short: "So", days: [0], periods: [] },
];

// Extra days off such as company holidays, in Swiss time, both dates included.
// Public holidays are already covered in src/lib/holidays.ts.
// Example: { from: "2027-07-19", to: "2027-07-31", reason: "Betriebsferien" }
export const extraClosures: { from: string; to: string; reason: string }[] = [];

// Places around the shop that customers come from (used for areaServed and copy).
export const serviceArea = [
  "Luzern",
  "Littau",
  "Kriens",
  "Emmen",
  "Horw",
  "Ebikon",
  "Root",
  "Malters",
  "Meggen",
  "Adligenswil",
];

export const carKeyServices = [
  {
    title: "Autoschlüssel kopieren",
    description:
      "Zweitschlüssel oder Ersatzschlüssel für Ihr Auto: Schlüsselbart fräsen und Transponder (Wegfahrsperre) übertragen bzw. anlernen.",
  },
  {
    title: "Keyless-Schlüssel (Keyless Go / Smart Key)",
    description:
      "Kopie und Programmierung von Keyless-Entry- und Keyless-Go-Schlüsseln sowie Funkschlüsseln mit Fernbedienung.",
  },
  {
    title: "Autoschlüssel reparieren",
    description:
      "Defektes Gehäuse, abgebrochener Klappschlüssel, Tasten ohne Funktion, Platine oder Batterie: Wir reparieren statt teuer neu zu kaufen.",
  },
  {
    title: "Wegfahrsperre & Transponder",
    description:
      "Transponderschlüssel programmieren und Wegfahrsperre anlernen. Kostenloser Autoschlüsseltest: Wir prüfen, ob Funk und Transponder funktionieren.",
  },
];

export const carBrands = [
  "VW",
  "Audi",
  "BMW",
  "Mercedes-Benz",
  "Škoda",
  "Seat",
  "Cupra",
  "Opel",
  "Ford",
  "Renault",
  "Dacia",
  "Peugeot",
  "Citroën",
  "Fiat",
  "Alfa Romeo",
  "Jeep",
  "Toyota",
  "Lexus",
  "Mazda",
  "Nissan",
  "Honda",
  "Mitsubishi",
  "Subaru",
  "Suzuki",
  "Hyundai",
  "Kia",
  "Volvo",
  "Mini",
  "Porsche",
  "Land Rover",
  "Jaguar",
  "Smart",
];

export type FaqTopic = "auto" | "schluessel" | "schuh";

// `home` marks the short selection on the start page; the service pages show
// every entry of their topic.
export const faq: { question: string; answer: string; topics: FaqTopic[]; home?: boolean }[] = [
  {
    question: "Kann ich bei Ihnen einen Autoschlüssel kopieren lassen?",
    topics: ["auto", "schluessel"],
    home: true,
    answer:
      "Ja. Wir kopieren Autoschlüssel aller gängigen Automarken in Luzern – klassische Schlüssel mit Transponder, Funkschlüssel und Keyless-Schlüssel. Rufen Sie kurz an (+41 76 401 88 42) und nennen Sie Marke, Modell und Jahrgang, dann sagen wir Ihnen, was nötig ist.",
  },
  {
    question: "Ich habe meinen einzigen Autoschlüssel verloren. Was kann ich tun?",
    topics: ["auto"],
    home: true,
    answer:
      "Ohne Originalschlüssel können wir leider keinen neuen Autoschlüssel machen. Bitte wenden Sie sich an Ihre Markengarage. Haben Sie noch einen funktionierenden Schlüssel, bringen Sie ihn vorbei: Wir machen Ihnen einen Zweitschlüssel.",
  },
  {
    question: "Können Sie Keyless-Go-Schlüssel kopieren und programmieren?",
    topics: ["auto"],
    answer:
      "Ja. Wir kopieren und programmieren sowohl Keyless-Schlüssel (Keyless Entry / Keyless Go / Smart Key) als auch Autoschlüssel ohne Keyless-Funktion.",
  },
  {
    question: "Für welche Automarken machen Sie Autoschlüssel?",
    topics: ["auto"],
    answer:
      "Für jede gängige Automarke, z. B. VW, Audi, BMW, Mercedes-Benz, Škoda, Seat, Opel, Ford, Renault, Peugeot, Citroën, Fiat, Toyota, Mazda, Nissan, Honda, Hyundai, Kia, Volvo, Mini, Porsche und viele mehr.",
  },
  {
    question: "Kann man einen kaputten Autoschlüssel reparieren?",
    topics: ["auto"],
    answer:
      "Meistens ja. Wir ersetzen defekte Gehäuse und Klappschlüssel, reparieren Tasten und Platinen und wechseln die Batterie – oft günstiger und schneller als ein neuer Schlüssel von der Garage.",
  },
  {
    question: "Was kostet ein Autoschlüssel mit Wegfahrsperre?",
    topics: ["auto", "schluessel"],
    home: true,
    answer:
      "Das hängt vom Fahrzeugmodell ab. Rufen Sie uns an oder kommen Sie vorbei für einen kostenlosen Autoschlüsseltest und eine unverbindliche Preisauskunft.",
  },
  {
    question: "Wo kann ich in Luzern einen Schlüssel kopieren lassen?",
    topics: ["schluessel"],
    answer:
      "Bei Braca Service an der Luzernerstrasse 117 in 6014 Luzern (Littau). Wir kopieren Haus-, Wohnungs-, Briefkasten-, Velo-, Motorrad- und Autoschlüssel, meist sofort, während Sie warten. Sicherheitsschlüssel von dormakaba (KABA), Sea, EVVA, Abus und VOX machen wir als verifizierter Partner nach Code.",
  },
  {
    question: "Ich habe mich ausgesperrt. Machen Sie Türöffnungen?",
    topics: ["schluessel"],
    home: true,
    answer:
      "Ja, wir öffnen Türen im Notfall in Luzern und Umgebung. Rufen Sie an: +41 76 401 88 42, wir sagen Ihnen sofort, wann wir bei Ihnen sein können. Einen 24/7-Notdienst bieten wir nicht an.",
  },
  {
    question: "Wo finde ich einen Schuster in Luzern?",
    topics: ["schuh"],
    answer:
      "Braca Service ist Schuhmacher bzw. Schuster an der Luzernerstrasse 117 in 6014 Luzern (Littau). Wir ersetzen Absätze, besohlen Schuhe neu, weiten sie und machen orthopädische Anpassungen. Kleine Reparaturen sind oft in 30–60 Minuten fertig. Telefon: +41 76 401 88 42.",
  },
  {
    question: "Wie lange dauert eine Schuhreparatur?",
    topics: ["schuh"],
    home: true,
    answer:
      "Kleine Reparaturen dauern meist 30–60 Minuten; Besohlen oder aufwändigere Arbeiten können 1–3 Werktage benötigen.",
  },
  {
    question: "Bieten Sie Express-Service an?",
    topics: ["schluessel", "schuh"],
    answer:
      "Ja, viele Reparaturen (Absatz, Batteriewechsel, Schlüsselduplikate) erledigen wir oft sofort, während Sie warten.",
  },
  {
    question: "Reparieren Sie auch Markenschuhe, und machen Sie orthopädische Anpassungen?",
    topics: ["schuh"],
    answer:
      "Wir reparieren Markenschuhe professionell und bieten orthopädische Anpassungen nach Bedarf an.",
  },
  {
    question: "Welche Zahlungsmöglichkeiten gibt es?",
    topics: ["auto", "schluessel", "schuh"],
    home: true,
    answer:
      "Wir akzeptieren TWINT und Bargeld. Kartenzahlungen sind derzeit leider nicht möglich.",
  },
  {
    question: "Wie kann ich Sie anrufen oder besuchen?",
    topics: ["auto", "schluessel", "schuh"],
    answer:
      "Rufen Sie an: +41 76 401 88 42 oder kommen Sie vorbei: Luzernerstrasse 117, 6014 Luzern. Wir freuen uns auf Ihren Besuch.",
  },
];

export const faqFor = (topic?: FaqTopic) => faq.filter((f) => (topic ? f.topics.includes(topic) : f.home));
