import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import bracaLogo from "@/assets/braca_logo.png";
import { business } from "@/lib/business";
import { carKeyPage, locksmithPage, pages, shoePage } from "@/lib/pages";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: carKeyPage.path, label: "Autoschlüssel" },
  { href: locksmithPage.path, label: "Schlüsseldienst" },
  { href: shoePage.path, label: "Schuhmacher" },
  { href: "/#services", label: "Alle Leistungen" },
  { href: "#opening-hours", label: "Öffnungszeiten und Kontakt" },
];

const Header = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (item: (typeof navLinks)[number], className: string) => (
    <a
      // Every real page has its own hours section; the "not found" page does not.
      href={item.href.startsWith("#") && !pages.some((p) => p.path === pathname) ? `/${item.href}` : item.href}
      onClick={() => setOpen(false)}
      aria-current={item.href === pathname ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center font-semibold text-ink underline-offset-[6px] hover:text-brand hover:underline",
        "aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:decoration-2",
        className
      )}
    >
      {item.label}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Zum Inhalt springen
      </a>
      <div className="wrap flex min-h-16 items-center justify-between gap-4 lg:min-h-20 lg:flex-wrap">
        <a href="/" className="-ml-1 flex min-h-11 shrink-0 items-center" aria-label="Braca Service, Startseite">
          <img src={bracaLogo} alt="Braca Multi Service" className="h-[min(2.25rem,11vw)] w-auto lg:h-12" width={940} height={317} />
        </a>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex flex-wrap gap-x-7">
            {navLinks.slice(0, 3).map((l) => (
              <li key={l.href}>{link(l, "")}</li>
            ))}
            <li>{link({ href: "#opening-hours", label: "Kontakt" }, "")}</li>
          </ul>
        </nav>
        <a
          href={`tel:${business.phoneHref}`}
          className="hidden min-h-11 items-center gap-2 text-[1.1875rem] font-bold text-brand underline-offset-4 hover:underline lg:flex"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          {business.phoneShort}
        </a>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-2 flex min-h-11 items-center gap-2 px-2 text-[min(1.0625rem,5vw)] font-bold text-ink lg:hidden [@media(scripting:none)]:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          Menü
        </button>
      </div>

      <nav id="menu" aria-label="Menü" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-white pb-3 lg:hidden">
        <ul className="wrap divide-y divide-rule">
          {navLinks.map((l) => (
            <li key={l.href}>{link(l, "min-h-[3.25rem] text-[1.1875rem]")}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
