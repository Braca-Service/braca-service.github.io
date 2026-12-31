import { business, serviceArea } from "@/lib/business";
import { homePage, servicePages } from "@/lib/pages";

// Extra bottom padding on phones keeps the fixed call bar from covering the
// footer, and keeps that space in the footer's colour instead of a white strip.
const Footer = () => {
  return (
    <footer className="on-ink pb-[calc(9rem+env(safe-area-inset-bottom))] pt-14 sm:pb-8 sm:pt-20">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className="font-display text-[1.75rem] font-bold leading-tight">Braca Service</p>
            <p className="mt-3 max-w-[26rem] text-white/75">
              Schlüsseldienst, Autoschlüssel und Schuhmacher (Schuster) an der Luzernerstrasse in Luzern-Littau.
            </p>
            <p className="mt-5">
              <a
                href={`tel:${business.phoneHref}`}
                className="font-display text-[1.5rem] font-bold underline decoration-white/30 decoration-2 underline-offset-4 hover:decoration-brass"
              >
                {business.phoneDisplay}
              </a>
            </p>
            <p className="mt-1">
              <a href={`mailto:${business.email}`} className="inline-block py-1.5 text-white/85 underline-offset-4 [overflow-wrap:anywhere] hover:underline">
                {business.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-bold">Leistungen</p>
            <ul className="mt-2 space-y-1">
              {servicePages.map((p) => (
                <li key={p.path}>
                  <a href={p.path} className="inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline">
                    {p.name} Luzern
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`${homePage.path}#services`}
                  className="inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline"
                >
                  Alle Leistungen
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-bold">Adresse</p>
            <address className="mt-3 not-italic text-white/85">
              {business.streetAddress}
              <br />
              {business.postalCode} {business.locality}
            </address>
            <ul className="mt-2 space-y-1">
              <li>
                <a
                  href={business.routeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline"
                >
                  Route planen
                </a>
              </li>
              <li>
                <a
                  href={business.reviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline"
                >
                  Auf Google bewerten
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-2 border-t border-white/20 pt-6 text-[0.9375rem] text-white/65">
          <p>Für Kundinnen und Kunden aus {serviceArea.join(", ")} und Umgebung.</p>
          <p>
            {/* The prerendered year can lag behind the visitor's until the next build. */}
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Braca Service. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
