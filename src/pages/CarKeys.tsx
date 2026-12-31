import PageLayout from "@/components/PageLayout";
import LandingHero from "@/components/landing/LandingHero";
import Steps from "@/components/landing/Steps";
import RelatedServices from "@/components/landing/RelatedServices";
import CarKeySection from "@/components/CarKeySection";
import FAQSection from "@/components/FAQSection";
import OpeningHours from "@/components/OpeningHours";
import { carPhoto } from "@/lib/photos";
import { carKeyPage } from "@/lib/pages";

const CarKeys = () => (
  <PageLayout page={carKeyPage}>
    <LandingHero
      page={carKeyPage}
      heading="Autoschlüssel kopieren und reparieren in Luzern"
      intro="Sie brauchen einen Zweitschlüssel, oder der Funkschlüssel ist kaputt? Wir kopieren, programmieren und reparieren Autoschlüssel fast jeder Marke, mit und ohne Keyless."
      photo={carPhoto}
    />
    <CarKeySection heading="Unsere Leistungen rund um den Autoschlüssel" onOwnPage />
    <Steps
      heading="So kommen Sie zu Ihrem Autoschlüssel"
      steps={[
        {
          title: "Anrufen",
          text: "Nennen Sie uns Marke, Modell und Jahrgang. Wir sagen Ihnen, was möglich ist und was es kostet.",
        },
        {
          title: "Vorbeikommen",
          text: "Bringen Sie Ihren Originalschlüssel mit an die Luzernerstrasse 117. Wir sagen Ihnen am Telefon, ob auch das Fahrzeug nötig ist.",
        },
        {
          title: "Mitnehmen",
          text: "Wir kopieren oder reparieren den Schlüssel und testen Funk und Transponder. Vieles erledigen wir, während Sie warten.",
        },
      ]}
    />
    <FAQSection topic="auto" heading="Fragen zu Autoschlüsseln" />
    <OpeningHours />
    <RelatedServices current={carKeyPage} />
  </PageLayout>
);

export default CarKeys;
