import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import CallButton from "@/components/CallButton";
import { business } from "@/lib/business";
import { describeReopening } from "@/lib/openStatus";
import { useOpenStatus } from "@/hooks/use-open-status";

const mailLink = `mailto:${business.email}?subject=${encodeURIComponent("Anfrage")}&body=${encodeURIComponent(
  "Mein Anliegen:\n\nBei Autoschlüsseln bitte angeben\nMarke:\nModell:\nJahrgang:\n\nMeine Telefonnummer:\n"
)}`;

// Sizes are capped in vw so the bar stays small with large system fonts.
const MobileCallBar = () => {
  const status = useOpenStatus()?.status;
  // Starts away, so it never flashes over the hero; stays away while the hero's own buttons are visible.
  const [away, setAway] = useState(true);

  useEffect(() => {
    const actions = document.querySelector("[data-hero-actions]");
    if (!actions) {
      setAway(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setAway(entry.isIntersecting));
    observer.observe(actions);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-away={away}
      className="call-bar fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-white px-[min(0.75rem,3vw)] pt-[min(0.75rem,3vw)] pb-[calc(min(0.75rem,3vw)+env(safe-area-inset-bottom))] sm:hidden"
    >
      {status?.open === false && (
        <p className="-mt-[min(0.5rem,2vw)] mb-[min(0.25rem,1vw)] flex flex-wrap items-center justify-between gap-x-3 text-[min(0.9375rem,4.2vw)] leading-tight text-graphite">
          <span>Geschlossen bis {describeReopening(status.reopens, true)}</span>
          <a href={mailLink} className="text-link inline-flex min-h-[44px] items-center">
            E-Mail schreiben
          </a>
        </p>
      )}
      <div className="flex gap-[min(0.5rem,2vw)]">
        <CallButton className="min-h-[min(3rem,14vw)] flex-1 gap-[min(0.625rem,2vw)] px-[min(0.5rem,2vw)] text-[min(1.1875rem,5.2vw)]" />
        <a
          href={business.routeLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Route zur ${business.streetAddress} planen`}
          className="flex min-h-[min(3rem,14vw)] shrink-0 items-center justify-center gap-[min(0.375rem,1.5vw)] rounded-lg border-2 border-brand px-[min(0.75rem,3vw)] text-[min(1.0625rem,4.6vw)] font-bold text-brand"
        >
          <MapPin className="h-[min(1.25rem,5.5vw)] w-[min(1.25rem,5.5vw)]" aria-hidden="true" />
          Route
        </a>
      </div>
    </div>
  );
};

export default MobileCallBar;
