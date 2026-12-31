import PageLayout from "@/components/PageLayout";
import LandingHero from "@/components/landing/LandingHero";
import ServiceDetail from "@/components/landing/ServiceDetail";
import RelatedServices from "@/components/landing/RelatedServices";
import FAQSection from "@/components/FAQSection";
import OpeningHours from "@/components/OpeningHours";
import { shoePhoto } from "@/lib/photos";
import { shoePage } from "@/lib/pages";
import { serviceByTitle } from "@/lib/services";

const Shoemaker = () => (
  <PageLayout page={shoePage}>
    <LandingHero
      page={shoePage}
      heading="Schuhmacher und Schuster in Luzern"
      intro="Wir ersetzen Absätze, besohlen Ihre Schuhe neu, weiten sie und passen sie orthopädisch an. Kleine Reparaturen sind oft in 30–60 Minuten fertig."
      photo={shoePhoto}
    />
    <ServiceDetail
      heading="Schuhe reparieren statt wegwerfen"
      intro="Ob Damenabsatz, Herrenschuh, Stiefel oder Wanderschuh: Wir reparieren fachgerecht und mit hochwertigem Material. Zu uns nach Littau kommen Kundinnen und Kunden aus der ganzen Stadt Luzern und aus Kriens, Horw, Emmen, Ebikon, Malters und Umgebung."
      items={serviceByTitle("Schuhreparaturen").items}
    />
    <ServiceDetail
      heading="Näharbeiten"
      intro="Auch Ihre Kleider flicken und ändern wir."
      items={serviceByTitle("Näharbeiten").items}
      tinted
    />
    <FAQSection topic="schuh" heading="Fragen zur Schuhreparatur" />
    <OpeningHours />
    <RelatedServices current={shoePage} />
  </PageLayout>
);

export default Shoemaker;
