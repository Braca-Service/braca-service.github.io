import { Plus } from "lucide-react";
import { business, faqFor, type FaqTopic } from "@/lib/business";
import { servicePages } from "@/lib/pages";
import { cn } from "@/lib/utils";

// Native <details> so the answers are part of the static HTML that
// search engines and AI agents read, even without JavaScript.
const FAQSection = ({ topic, heading = "Häufige Fragen" }: { topic?: FaqTopic; heading?: string }) => {
  const items = faqFor(topic);

  return (
    <section id="faq" className={cn("py-14 sm:py-20", !topic && "border-t border-rule")}>
      <div className="wrap">
        <div className="max-w-[52rem]">
          <h2 className="h-section">{heading}</h2>
          <div className="mt-6 border-t border-rule">
            {items.map((item) => (
              <details key={item.question} className="fold group border-b border-rule">
                <summary className="flex cursor-pointer items-start justify-between gap-5 py-4 sm:py-5">
                  <h3 className="text-[1.0625rem] font-bold leading-snug tracking-normal group-hover:text-brand sm:text-[1.1875rem]">
                    {item.question}
                  </h3>
                  <Plus
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-[42rem] pb-6 pr-8">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6">
            {!topic && (
              <>
                Mehr Antworten zu{" "}
                {servicePages.map((page, i) => (
                  <span key={page.path}>
                    {i > 0 && (i === servicePages.length - 1 ? " und " : ", ")}
                    <a href={`${page.path}#faq`} className="text-link">
                      {page.name}
                    </a>
                  </span>
                ))}
                .{" "}
              </>
            )}
            Ihre Frage fehlt? Rufen Sie an:{" "}
            <a href={`tel:${business.phoneHref}`} className="text-link whitespace-nowrap">
              {business.phoneShort}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
