import { business, carBrands, carKeyServices, extraClosures, faqFor, openingHours, serviceArea, siteUrl } from "@/lib/business";
import { publicHolidays } from "@/lib/holidays";
import { homePage, type PageMeta } from "@/lib/pages";

const schemaDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const buildYear = new Date().getFullYear();

// schema.org JSON-LD for search engines and AI agents. Injected into each
// prerendered page by scripts/prerender.js.
export const structuredData = (page: PageMeta) => {
  const businessId = `${siteUrl}#business`;
  const pageUrl = new URL(page.path, siteUrl).href;
  const isHome = page.path === homePage.path;
  const pageFaq = faqFor(page.faqTopic);

  const offer = (name: string, description: string) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description, areaServed: "Luzern" },
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Locksmith", "LocalBusiness"],
        "@id": businessId,
        name: business.name,
        alternateName: ["Braca Service", "Braca Multi Service"],
        description:
          "Schlüsseldienst, Schuhmacher und Schuster in Luzern. Autoschlüssel kopieren und reparieren für fast jede Automarke – mit und ohne Keyless. Wegfahrsperre programmieren, Schlüssel nachmachen, Schuhreparaturen, Gravuren und Stempel. Verifizierter Partner von dormakaba, Sea, EVVA, Abus und VOX.",
        url: siteUrl,
        image: `${siteUrl}og-image.png`,
        logo: `${siteUrl}favicon.png`,
        telephone: business.phoneHref,
        email: business.email,
        priceRange: "$$",
        currenciesAccepted: "CHF",
        paymentAccepted: "Cash, TWINT",
        address: {
          "@type": "PostalAddress",
          streetAddress: business.streetAddress,
          addressLocality: business.locality,
          postalCode: business.postalCode,
          addressRegion: business.region,
          addressCountry: "CH",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: business.latitude,
          longitude: business.longitude,
        },
        hasMap: business.mapsLink,
        areaServed: serviceArea.map((name) => ({ "@type": "City", name })),
        // Generated from the same opening hours the page shows, so they can't drift apart.
        openingHoursSpecification: openingHours.flatMap((group) => {
          const days = group.days.map((d) => schemaDays[d]);
          return group.periods.map(([opens, closes]) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: days.length === 1 ? days[0] : days,
            opens,
            closes,
          }));
        }),
        // Closed days (opens = closes = 00:00) for the build year and the next.
        specialOpeningHoursSpecification: [
          ...[buildYear, buildYear + 1].flatMap(publicHolidays).map((h) => ({ name: h.name, from: h.date, to: h.date })),
          ...extraClosures.map((c) => ({ name: c.reason, from: c.from, to: c.to })),
        ].map(({ name, from, to }) => ({
          "@type": "OpeningHoursSpecification",
          name,
          validFrom: from,
          validThrough: to,
          opens: "00:00",
          closes: "00:00",
        })),
        knowsAbout: [
          "Autoschlüssel kopieren",
          "Autoschlüssel reparieren",
          "Keyless Go Schlüssel",
          "Funkschlüssel",
          "Transponderschlüssel",
          "Wegfahrsperre programmieren",
          "Schlüssel nachmachen",
          "Schlüsseldienst",
          "Schlüssel kopieren",
          "Schlüsselservice",
          "Türöffnung",
          "Notfall-Türöffnung",
          "Zylinderschlüssel nach Code",
          "Schuhreparatur",
          "Schuhmacher",
          "Schuster",
          "Absatz ersetzen",
          "Schuhe besohlen",
          "Gravuren",
          "Stempel",
          ...carBrands.map((brand) => `${brand} Autoschlüssel`),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Dienstleistungen",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Autoschlüssel",
              itemListElement: carKeyServices.map((s) => offer(s.title, s.description)),
            },
            offer(
              "Schlüsseldienst",
              "Türöffnung im Notfall (kein 24/7-Service), Schlüssel nachmachen, Zylinderschlüssel nach Code, Briefkasten-, Velo- und Motorradschlüssel. Partner von dormakaba, Sea, EVVA, Abus und VOX."
            ),
            offer(
              "Schuhmacher / Schuster / Schuhreparatur",
              "Absatz ersetzen, Schuhe neu besohlen, orthopädische Anpassungen, Weiten, Wanderschuh-Service."
            ),
            offer("Gravuren", "Briefkastenschilder, Klingelschilder, Türschilder, Namensschilder, Hundemarken."),
            offer("Stempel", "Individuelle Automatikstempel in 24 Stunden."),
            offer("Schleifservice", "Messer, Scheren, Heckenscheren und Rasenmähermesser schleifen."),
          ],
        },
        sameAs: [business.mapsLink],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        url: siteUrl,
        name: business.name,
        inLanguage: "de-CH",
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: "de-CH",
        isPartOf: { "@id": `${siteUrl}#website` },
        about: { "@id": businessId },
        ...(isHome ? {} : { breadcrumb: { "@id": `${pageUrl}#breadcrumb` } }),
      },
      ...(isHome
        ? []
        : [
            {
              "@type": "BreadcrumbList",
              "@id": `${pageUrl}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: homePage.name, item: siteUrl },
                { "@type": "ListItem", position: 2, name: page.name, item: pageUrl },
              ],
            },
          ]),
      ...(page.serviceType
        ? [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: page.serviceType,
              serviceType: page.serviceType,
              description: page.description,
              url: pageUrl,
              provider: { "@id": businessId },
              areaServed: serviceArea.map((name) => ({ "@type": "City", name })),
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: pageFaq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
};
