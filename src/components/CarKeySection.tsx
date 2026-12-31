import { carBrands, carKeyServices } from "@/lib/business";
import { cn } from "@/lib/utils";
import { carKeyPage } from "@/lib/pages";

// Alphabetical, so people can scan for their brand.
const brandsAz = [...carBrands].sort((a, b) => a.localeCompare(b, "de"));

// The start page links to the car key page, which adds the single services.
const CarKeySection = ({ heading = "Zweitschlüssel fürs Auto", onOwnPage = false }) => (
  <section id="autoschluessel" className="bg-tint py-14 sm:py-20">
    <div className="wrap">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-[min(3.5rem,4.5vw)]">
        <div className="lg:col-span-5">
          <h2 className="h-section">{heading}</h2>
          <p className="lead mt-4">
            Mit oder ohne Keyless, oft günstiger und schneller als in der Garage. Der Autoschlüsseltest ist kostenlos.
          </p>
          <div className="mt-6 rounded-lg bg-white p-5">
            <h3 className="h-item">Bitte bringen Sie das Original mit</h3>
            <p className="mt-1.5">
              Ohne Originalschlüssel können wir keinen neuen machen. Haben Sie den einzigen verloren, wenden Sie sich
              bitte an Ihre Markengarage.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          {onOwnPage && (
            <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {carKeyServices.map((service) => (
                <div key={service.title}>
                  <dt className="h-item font-bold text-ink">{service.title}</dt>
                  <dd className="mt-1.5">{service.description}</dd>
                </div>
              ))}
            </dl>
          )}
          <h3 className={cn("h-item", onOwnPage && "mt-10")}>Für diese Marken und weitere</h3>
          <p className="mt-1.5 leading-relaxed">{brandsAz.join(", ")}.</p>
          {!onOwnPage && (
            <p className="mt-6">
              <a href={carKeyPage.path} className="text-link inline-flex min-h-11 items-center">
                Mehr zu Autoschlüsseln
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default CarKeySection;
