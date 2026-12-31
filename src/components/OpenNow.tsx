import { describeReopening, hoursSummary } from "@/lib/openStatus";
import { useOpenStatus } from "@/hooks/use-open-status";
import { cn } from "@/lib/utils";

// Live open/closed line. The prerendered HTML shows the plain hours; the
// status replaces them once the page runs in the browser.
const OpenNow = ({ className }: { className?: string }) => {
  const status = useOpenStatus()?.status;

  let title = "Öffnungszeiten:";
  let detail = hoursSummary;
  if (status?.open === true) {
    title = "Jetzt geöffnet";
    detail = `bis ${status.until} Uhr`;
  } else if (status?.open === false) {
    title = status.closure ? `Heute geschlossen (${status.closure}),` : "Jetzt geschlossen,";
    detail = `öffnet ${describeReopening(status.reopens)}`;
  }

  return (
    <p className={cn("flex items-baseline gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn("h-2.5 w-2.5 shrink-0 rounded-full border-2", status?.open ? "border-open bg-open" : "border-slate")}
      />
      <span>
        <strong className="font-bold text-ink">{title}</strong> {detail}
      </span>
    </p>
  );
};

export default OpenNow;
