import HeroActions from "@/components/HeroActions";
import { wallPhoto, wallWideSrcSet } from "@/lib/photos";

// Phones: text first, then the key wall. Large screens: the key wall runs the
// full width and the text sits on a white panel standing on its lower edge.
const Hero = () => (
  <section className="relative flex flex-col lg:block lg:pt-[9rem] xl:pt-[11rem]">
    <div className="wrap relative z-10">
      <div className="pb-8 pt-8 sm:pt-12 lg:w-[min(38rem,100%)] lg:bg-white lg:px-10 lg:pb-10 lg:pt-10">
        <h1 className="h-page">Autoschlüssel, Schlüsseldienst und Schuhmacher in Luzern</h1>
        <p className="lead mt-4">
          Wir kopieren und reparieren Autoschlüssel fast jeder Marke, machen Schlüssel nach und flicken Schuhe. Vieles,
          während Sie warten.
        </p>
        <HeroActions />
      </div>
    </div>
    <picture className="lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0">
      <source media="(min-width: 1024px)" srcSet={wallWideSrcSet} sizes="100vw" />
      <img
        src={wallPhoto.src}
        srcSet={wallPhoto.srcSet}
        sizes="100vw"
        width={wallPhoto.width}
        height={wallPhoto.height}
        alt={wallPhoto.alt}
        className="photo aspect-[3/2] sm:aspect-[2/1] lg:aspect-auto lg:h-full"
      />
    </picture>
  </section>
);

export default Hero;
