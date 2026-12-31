import PageLayout from "@/components/PageLayout";
import LandingHero from "@/components/landing/LandingHero";
import ServiceDetail from "@/components/landing/ServiceDetail";
import RelatedServices from "@/components/landing/RelatedServices";
import FAQSection from "@/components/FAQSection";
import OpeningHours from "@/components/OpeningHours";
import CallButton from "@/components/CallButton";
import { blanksPhoto } from "@/lib/photos";
import { carKeyPage, locksmithPage } from "@/lib/pages";

const partners = ["dormakaba (KABA)", "Sea", "EVVA", "Abus", "VOX"];

const keysWeCopy = [
  "Haus- und Wohnungsschlüssel",
  "Zylinderschlüssel und Ersatzschlüssel nach Code",
  "Briefkastenschlüssel",
  "Velo- und Motorradschlüssel",
];

const Locksmith = () => (
  <PageLayout page={locksmithPage}>
    <LandingHero
      page={locksmithPage}
      heading="Schlüsseldienst in Luzern"
      intro="Haus-, Wohnungs-, Briefkasten- und Veloschlüssel machen wir präzise nach, meist sofort, während Sie warten. Ausgesperrt? Wir öffnen Ihre Tür im Notfall, bieten aber keinen 24/7-Notdienst."
      photo={blanksPhoto}
    />
    <ServiceDetail
      heading="Schlüssel nachmachen lassen"
      intro="Bringen Sie einfach Ihren Originalschlüssel oder Ihre Sicherheitskarte vorbei."
      items={keysWeCopy}
    />

    <section className="bg-tint py-14 sm:py-20">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-x-[min(3.5rem,4.5vw)]">
        <div>
          <h2 className="h-section">Ausgesperrt?</h2>
          <p className="lead mt-4">
            Tür ins Schloss gefallen oder Schlüssel verloren? Wir öffnen Ihre Haus- oder Wohnungstür in Luzern und
            Umgebung. Rufen Sie an, wir sagen Ihnen sofort, wann wir bei Ihnen sein können.
          </p>
          <p className="mt-3 font-bold text-ink">Wir bieten keinen 24/7-Notdienst an.</p>
          <CallButton className="mt-6" />
        </div>
        <div>
          <h2 className="h-section">Sicherheitsschlüssel nach Code</h2>
          <p className="lead mt-4">
            Als verifizierter Partner machen wir Sicherheits- und Zylinderschlüssel von {partners.slice(0, -1).join(", ")}{" "}
            und {partners.at(-1)}.
          </p>
          <p className="mt-6">
            Autoschlüssel?{" "}
            <a href={carKeyPage.path} className="text-link">
              Mehr zu Autoschlüsseln
            </a>
          </p>
        </div>
      </div>
    </section>

    <FAQSection topic="schluessel" heading="Fragen zum Schlüsseldienst" />
    <OpeningHours />
    <RelatedServices current={locksmithPage} />
  </PageLayout>
);

export default Locksmith;
