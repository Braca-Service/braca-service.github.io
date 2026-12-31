import PageLayout from "@/components/PageLayout";
import CallButton from "@/components/CallButton";
import { homePage, servicePages, type PageMeta } from "@/lib/pages";

const notFoundPage: PageMeta = {
  path: "/404",
  name: "Seite nicht gefunden",
  title: "Seite nicht gefunden | Braca Service Luzern",
  description: "Diese Seite gibt es nicht.",
  noindex: true,
};

const NotFound = () => (
  <PageLayout page={notFoundPage}>
    <section className="wrap py-14 sm:py-24">
      <h1 className="h-page">Diese Seite gibt es nicht</h1>
      <p className="lead mt-4">Wählen Sie eine dieser Seiten oder rufen Sie uns an.</p>
      <ul className="mt-6">
        {[homePage, ...servicePages].map((p) => (
          <li key={p.path}>
            <a href={p.path} className="text-link inline-flex min-h-11 items-center">
              {p.name}
            </a>
          </li>
        ))}
      </ul>
      <div data-hero-actions className="mt-6">
        <CallButton />
      </div>
    </section>
  </PageLayout>
);

export default NotFound;
