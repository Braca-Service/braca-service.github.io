import { Plus } from "lucide-react";
import Photo from "@/components/Photo";
import { carPhoto, blanksPhoto, shoePhoto } from "@/lib/photos";
import { carKeyPage, locksmithPage, shoePage } from "@/lib/pages";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";

// The three trades with their own pages lead with a photograph; the rest unfold.
const trades = [
  {
    page: carKeyPage,
    photo: carPhoto,
    title: "Autoschlüssel",
    text: "Kopieren, programmieren und reparieren, auch Keyless.",
    className: "col-span-2 lg:col-span-1",
  },
  { page: locksmithPage, photo: blanksPhoto, title: "Schlüssel nachmachen", text: "Meist in wenigen Minuten.", className: "" },
  { page: shoePage, photo: shoePhoto, title: "Schuhe reparieren", text: "Absätze, Sohlen und mehr.", className: "" },
];
const more = services.filter((s) => !s.href);

const ServicesGrid = () => (
  <section id="services" className="py-14 sm:py-20">
    <div className="wrap">
      <h2 className="h-section">Was wir für Sie machen</h2>
      <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-[1.6fr_1fr_1fr]">
        {trades.map((t) => (
          <li key={t.title} className={cn("group relative", t.className)}>
            <Photo
              photo={t.photo}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className={cn("object-bottom lg:aspect-auto lg:h-[23rem]", t.className ? "aspect-[3/2]" : "aspect-[4/3]")}
            />
            <h3 className="h-item mt-3.5">
              <a href={t.page.path} className="text-link after:absolute after:inset-0 group-hover:decoration-brand">
                {t.title}
              </a>
            </h3>
            <p className="mt-1">{t.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="h-item mt-12 sm:mt-16">Ausserdem</h3>
      <div className="mt-3 grid gap-x-10 border-t border-rule md:grid-cols-2">
        {more.map((service) => (
          <details key={service.title} className="fold group border-b border-rule">
            <summary className="flex cursor-pointer items-start justify-between gap-4 py-4 hover:text-brand">
              <span>
                <strong className="block font-bold text-ink">{service.title}</strong>
                {service.description}
              </span>
              <Plus
                aria-hidden="true"
                className="mt-0.5 h-6 w-6 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <ul className="list-disc space-y-1 pb-5 pl-5 marker:text-brand">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesGrid;
