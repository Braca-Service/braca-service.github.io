import PageLayout from "@/components/PageLayout";
import LandingHero from "@/components/landing/LandingHero";
import ServiceDetail from "@/components/landing/ServiceDetail";
import RelatedServices from "@/components/landing/RelatedServices";
import FAQSection from "@/components/FAQSection";
import OpeningHours from "@/components/OpeningHours";
import { shoePage } from "@/lib/pages";
import { serviceByTitle } from "@/lib/services";

const Shoemaker = () => (
  <PageLayout page={shoePage}>
    <LandingHero
      page={shoePage}
      heading="Schuhmacher & Schuster in Luzern – Schuhreparatur"
      intro="Ihr Schuster in Luzern-Littau. Reparieren statt wegwerfen: Wir ersetzen Absätze, besohlen Ihre Schuhe neu, weiten sie und passen sie orthopädisch an. Kleine Reparaturen sind oft in 30–60 Minuten fertig."
      highlights={["Schuhreparatur", "Absatz ersetzen", "Neu besohlen", "Orthopädische Anpassungen"]}
    />
    <ServiceDetail
      heading="Schuhreparaturen beim Schuhmacher in Luzern"
      intro="Ob Damenabsatz, Herrenschuh, Stiefel oder Wanderschuh: Wir reparieren fachgerecht und mit hochwertigem Material. Zu uns nach Littau kommen Kundinnen und Kunden aus der ganzen Stadt Luzern und aus Kriens, Horw, Emmen, Ebikon, Malters und Umgebung."
      service={serviceByTitle("Schuhreparaturen")}
    />
    <ServiceDetail
      heading="Näharbeiten"
      intro="Auch Kleidung retten wir: Hosen kürzen, Reissverschlüsse ersetzen und Flicken."
      service={serviceByTitle("Näharbeiten")}
      tone="steel"
    />
    <FAQSection topic="schuh" heading="Fragen zur Schuhreparatur" />
    <OpeningHours />
    <RelatedServices current={shoePage} />
  </PageLayout>
);

export default Shoemaker;
