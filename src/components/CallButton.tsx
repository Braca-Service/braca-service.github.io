import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

// The main action. Shows the number itself so people know exactly what tapping does.
const CallButton = ({ className }: { className?: string }) => (
  <a href={`tel:${business.phoneHref}`} className={cn("btn btn-main", className)}>
    <Phone className="h-[1.1em] w-[1.1em] shrink-0" aria-hidden="true" />
    <span className="whitespace-nowrap">
      <span className="sr-only">Anrufen: </span>
      {business.phoneShort}
    </span>
  </a>
);

export default CallButton;
