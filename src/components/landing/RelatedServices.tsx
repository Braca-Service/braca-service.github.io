import { homePage, servicePages, type PageMeta } from "@/lib/pages";

const RelatedServices = ({ current }: { current: PageMeta }) => (
  <section className="py-12 sm:py-16">
    <div className="wrap">
      <h2 className="h-item">Weitere Leistungen</h2>
      <ul className="mt-2 flex flex-wrap gap-x-8">
        {[
          ...servicePages.filter((p) => p.path !== current.path).map((p) => ({ href: p.path, label: `${p.name} Luzern` })),
          { href: `${homePage.path}#services`, label: "Alle Leistungen" },
        ].map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-link inline-flex min-h-11 items-center">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default RelatedServices;
