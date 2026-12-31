import type { FaqTopic } from "@/lib/business";

// Every prerendered page with its <head> metadata. scripts/prerender.js writes
// one HTML file per entry and builds the sitemap from this list.
export type PageMeta = {
  path: string;
  title: string;
  description: string;
  // Short name for breadcrumbs and cross-links.
  name: string;
  // Which FAQ entries the page shows; undefined = the start page selection.
  faqTopic?: FaqTopic;
  // schema.org Service name for the page's main service.
  serviceType?: string;
  // Keep the page out of search results (the "not found" page).
  noindex?: boolean;
  // Date (YYYY-MM-DD) the page's content last changed, for the sitemap's
  // <lastmod>. Update it only when the content really changes: Google ignores
  // lastmod values that change on every build.
  updated?: string;
};

export const homePage: PageMeta = {
  path: "/",
  name: "Startseite",
  title: "Schlüsseldienst & Autoschlüssel Luzern – Schuhmacher | Braca Service",
  description:
    "Schlüsseldienst, Schuhmacher & Schuster in Luzern: Autoschlüssel kopieren & reparieren – fast jede Marke, mit und ohne Keyless. Wegfahrsperre, Schlüssel kopieren, Schuhreparatur. Kostenloser Autoschlüsseltest.",
  updated: "2026-12-31",
};

export const carKeyPage: PageMeta = {
  path: "/autoschluessel-luzern/",
  name: "Autoschlüssel",
  title: "Autoschlüssel kopieren & reparieren in Luzern – auch Keyless | Braca Service",
  description:
    "Autoschlüssel nachmachen in Luzern für fast jede Automarke – mit und ohne Keyless. Funkschlüssel reparieren, Wegfahrsperre & Transponder programmieren. Kostenloser Autoschlüsseltest. ☎ +41 76 401 88 42",
  faqTopic: "auto",
  serviceType: "Autoschlüssel kopieren und reparieren",
  updated: "2026-12-31",
};

export const locksmithPage: PageMeta = {
  path: "/schluesseldienst-luzern/",
  name: "Schlüsseldienst",
  title: "Schlüsseldienst Luzern – Schlüssel kopieren & nachmachen | Braca Service",
  description:
    "Schlüsseldienst in Luzern: Türöffnung im Notfall, Schlüssel kopieren & nachmachen, Zylinderschlüssel nach Code, Briefkasten-, Velo- & Motorradschlüssel. Partner von dormakaba, Sea, EVVA, Abus & VOX.",
  faqTopic: "schluessel",
  serviceType: "Schlüsseldienst",
  updated: "2026-12-31",
};

export const shoePage: PageMeta = {
  path: "/schuhmacher-luzern/",
  name: "Schuhmacher",
  title: "Schuhmacher & Schuster Luzern – Schuhreparatur, Absatz & Sohle | Braca Service",
  description:
    "Schuhmacher & Schuster in Luzern: Absatz ersetzen, Schuhe neu besohlen, Weiten, orthopädische Anpassungen und Wanderschuh-Service. Kleine Reparaturen oft in 30–60 Minuten.",
  faqTopic: "schuh",
  serviceType: "Schuhreparatur",
  updated: "2026-12-31",
};

export const servicePages = [carKeyPage, locksmithPage, shoePage];
export const pages = [homePage, ...servicePages];
