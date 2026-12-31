import { business, serviceArea } from "@/lib/business";
import { homePage, servicePages } from "@/lib/pages";

const footerLink = "inline-flex min-h-11 items-center underline-offset-4 [overflow-wrap:anywhere] hover:underline";

// Extra bottom padding on phones keeps the fixed call bar from covering the footer.
const Footer = () => (
  <footer className="bg-ink pb-[calc(9rem+env(safe-area-inset-bottom))] pt-12 text-white [--focus:#fff] sm:pb-10">
    <div className="wrap">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-8">
        <div>
          <p className="text-[1.3125rem] font-bold">Braca Service</p>
          <p className="mt-2">
            {business.streetAddress}
            <br />
            {business.postalCode} {business.locality}
          </p>
          <a href={`tel:${business.phoneHref}`} className={`${footerLink} mt-1 font-bold`}>
            {business.phoneDisplay}
          </a>
          <br />
          <a href={`mailto:${business.email}`} className={footerLink}>
            {business.email}
          </a>
        </div>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {servicePages.map((p) => (
            <li key={p.path}>
              <a href={p.path} className={footerLink}>
                {p.name} Luzern
              </a>
            </li>
          ))}
          <li>
            <a href={`${homePage.path}#services`} className={footerLink}>
              Alle Leistungen
            </a>
          </li>
          <li>
            <a href={business.routeLink} target="_blank" rel="noopener noreferrer" className={footerLink}>
              Route planen
            </a>
          </li>
          <li>
            <a href={business.reviewLink} target="_blank" rel="noopener noreferrer" className={footerLink}>
              Auf Google bewerten
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-10 space-y-1.5 text-[0.9375rem] text-white/75">
        <p>Für Kundinnen und Kunden aus {serviceArea.join(", ")} und Umgebung.</p>
        <p>
          {/* The prerendered year can lag behind the visitor's until the next build. */}
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Braca Service
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
