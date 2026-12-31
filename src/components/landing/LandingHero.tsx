import HeroActions from "@/components/HeroActions";
import Photo from "@/components/Photo";
import type { PhotoSource } from "@/lib/photos";
import { homePage, type PageMeta } from "@/lib/pages";

type Props = { page: PageMeta; heading: string; intro: string; photo: PhotoSource };

const LandingHero = ({ page, heading, intro, photo }: Props) => (
  <section className="lg:grid lg:min-h-[34rem] lg:grid-cols-2">
    <div className="px-5 pb-8 pt-5 sm:px-8 lg:ml-auto lg:flex lg:w-full lg:max-w-[39rem] lg:flex-col lg:justify-center lg:py-12 lg:pr-14">
      <nav aria-label="Brotkrümel" className="mb-4 text-[0.9375rem]">
        <ol className="flex flex-wrap items-center gap-x-2">
          <li>
            <a href={homePage.path} className="inline-flex min-h-11 items-center text-brand underline underline-offset-4">
              {homePage.name}
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{page.name}</li>
        </ol>
      </nav>
      <h1 className="h-page">{heading}</h1>
      <p className="lead mt-4">{intro}</p>
      <HeroActions />
    </div>
    <Photo photo={photo} eager sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] object-bottom lg:aspect-auto lg:h-full" />
  </section>
);

export default LandingHero;
