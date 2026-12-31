import OpenNow from "@/components/OpenNow";
import RouteButton from "@/components/RouteButton";
import { business, openingHours } from "@/lib/business";
import { mapImage } from "@/lib/photos";
import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

const OpeningHours = () => {
  const live = useOpenStatus();
  const closedToday = live?.status?.open === false && live.status.closure;

  return (
    <section id="opening-hours" className="border-t border-rule lg:grid lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:ml-auto lg:w-full lg:max-w-[39rem] lg:pr-14">
        <h2 className="h-section">Öffnungszeiten und Kontakt</h2>
        <OpenNow className="mt-4" />

        <dl className="mt-6 border-t border-rule">
          {openingHours.map((g) => {
            const isToday = live !== null && g.days.includes(live.clock.day);
            return (
              <div
                key={g.label}
                className={cn(
                  "flex flex-wrap items-baseline justify-between gap-x-4 border-b border-rule py-3",
                  isToday && "font-bold text-ink"
                )}
              >
                <dt>
                  {g.label}
                  {isToday && (closedToday ? " (heute geschlossen)" : " (heute)")}
                </dt>
                <dd className="ml-auto text-right tabular-nums">
                  {g.periods.length
                    ? g.periods.map(([o, c]) => (
                        <span key={o} className="block">
                          {o}–{c}
                        </span>
                      ))
                    : "Geschlossen"}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-3 text-slate">An gesetzlichen Feiertagen geschlossen.</p>

        <address id="contact" className="mt-8 not-italic">
          <strong className="block text-[min(1.3125rem,7vw)] font-bold leading-snug text-ink">
            {business.streetAddress}
            <br />
            {business.postalCode} Luzern-Littau
          </strong>
          <a href={`tel:${business.phoneHref}`} className="text-link mt-3 flex min-h-11 w-fit items-center">
            {business.phoneDisplay}
          </a>
          <a href={`mailto:${business.email}`} className="text-link flex min-h-11 w-fit items-center [overflow-wrap:anywhere]">
            {business.email}
          </a>
        </address>
        <RouteButton className="mt-5 max-sm:w-full" />
      </div>

      <a
        href={business.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block min-h-[20rem] lg:min-h-0"
        aria-label="Geschäft in Google Maps öffnen"
      >
        <picture>
          <source media="(max-width: 639px)" srcSet={mapImage.phone} width={1200} height={900} />
          <img
            src={mapImage.wide}
            alt={mapImage.alt}
            width={1920}
            height={1440}
            loading="lazy"
            decoding="async"
            className="photo absolute inset-0 h-full"
          />
        </picture>
        <svg viewBox="0 0 32 42" aria-hidden="true" className="absolute left-1/2 top-1/2 h-14 w-auto -translate-x-1/2 -translate-y-full">
          <path d="M16 41C16 41 30 25 30 15.500A14 14 0 0 0 2 15.500C2 25 16 41 16 41Z" fill="#4a57a3" stroke="#fff" strokeWidth="2" />
          <circle cx="16" cy="15.500" r="5" fill="#fff" />
        </svg>
        <span className="absolute bottom-0 right-0 bg-white px-2 py-0.5 text-[0.8125rem] text-graphite">© swisstopo</span>
      </a>
    </section>
  );
};

export default OpeningHours;
