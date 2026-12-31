import CallButton from "@/components/CallButton";
import RouteButton from "@/components/RouteButton";
import OpenNow from "@/components/OpenNow";
import ShopAddress from "@/components/ShopAddress";

// Status, address and the two actions, shared by every hero. The phone call
// bar watches data-hero-actions and stays away while these are on screen.
const HeroActions = () => (
  <>
    <div className="mt-6">
      <OpenNow />
      <ShopAddress className="pl-5" />
    </div>
    <div data-hero-actions className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <CallButton />
      <RouteButton />
    </div>
  </>
);

export default HeroActions;
