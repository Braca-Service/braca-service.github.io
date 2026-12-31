import { MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

const RouteButton = ({ className }: { className?: string }) => (
  <a href={business.routeLink} target="_blank" rel="noopener noreferrer" className={cn("btn btn-plain", className)}>
    <MapPin className="h-[1.1em] w-[1.1em] shrink-0" aria-hidden="true" />
    Route planen
  </a>
);

export default RouteButton;
