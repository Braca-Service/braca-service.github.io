import wall640 from "@/assets/photos/schluesselwand-640.webp";
import wall1200 from "@/assets/photos/schluesselwand-1200.webp";
import wallWide1440 from "@/assets/photos/schluesselwand-breit-1440.webp";
import wallWide2400 from "@/assets/photos/schluesselwand-breit-2400.webp";
import car640 from "@/assets/photos/autoschluessel-640.webp";
import car1200 from "@/assets/photos/autoschluessel-1200.webp";
import blanks640 from "@/assets/photos/rohlinge-640.webp";
import blanks1200 from "@/assets/photos/rohlinge-1200.webp";
import shoe640 from "@/assets/photos/schuhmacher-640.webp";
import shoe1200 from "@/assets/photos/schuhmacher-1200.webp";
import mapPhone from "@/assets/photos/karte-littau-handy.webp";
import mapWide from "@/assets/photos/karte-littau-breit.webp";

// Stand-in photographs under the Unsplash licence until the shop has its own.
// Sources are listed in src/assets/photos/QUELLEN.md.
export type PhotoSource = { src: string; srcSet: string; width: number; height: number; alt: string };

const photo = (small: string, large: string, height: number, alt: string): PhotoSource => ({
  src: large,
  srcSet: `${small} 640w, ${large} 1200w`,
  width: 1200,
  height,
  alt,
});

export const wallPhoto = photo(wall640, wall1200, 800, "Schlüsselrohlinge in vielen Farben und Formen an einer Wand");
export const wallWideSrcSet = `${wallWide1440} 1440w, ${wallWide2400} 2400w`;
export const carPhoto = photo(car640, car1200, 900, "Autoschlüssel mit Fernbedienung");
export const blanksPhoto = photo(blanks640, blanks1200, 900, "Reihen von Schlüsselrohlingen");
export const shoePhoto = photo(shoe640, shoe1200, 900, "Hände bearbeiten einen Schuhleisten mit der Feile");
// Two crops of the same map, both centred on the shop, so street names stay readable on phones.
export const mapImage = {
  phone: mapPhone,
  wide: mapWide,
  alt: "Karte von Littau mit dem Geschäft an der Luzernerstrasse 117",
};
