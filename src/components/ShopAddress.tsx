import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

const ShopAddress = ({ className }: { className?: string }) => (
  <p className={cn("text-graphite", className)}>
    {business.streetAddress}, {business.postalCode} Luzern-Littau
  </p>
);

export default ShopAddress;
