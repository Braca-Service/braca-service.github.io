import { MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

// Where the shop is, for the hero on phones and tablets (large screens have the hours plate).
const ShopAddress = ({ className }: { className?: string }) => (
  <a
    href={business.routeLink}
    target="_blank"
    rel="noopener noreferrer"
    className={cn("inline-flex min-h-11 items-center gap-2 text-white", className)}
  >
    <MapPin className="-ml-1 h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden="true" />
    <span className="underline decoration-white/40 decoration-2 underline-offset-4">
      {business.streetAddress}, Luzern-Littau
    </span>
  </a>
);

export default ShopAddress;
