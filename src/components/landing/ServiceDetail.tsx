import { cn } from "@/lib/utils";

type Props = { heading: string; intro: string; items: string[]; tinted?: boolean };

const ServiceDetail = ({ heading, intro, items, tinted }: Props) => (
  <section className={cn("py-14 sm:py-20", tinted && "bg-tint")}>
    <div className="wrap grid gap-7 lg:grid-cols-12 lg:gap-x-[min(3.5rem,4.5vw)]">
      <div className="lg:col-span-6">
        <h2 className="h-section">{heading}</h2>
        <p className="lead mt-4">{intro}</p>
      </div>
      <ul className="list-disc space-y-2.5 pl-5 marker:text-brand sm:text-[1.1875rem] lg:col-span-6 lg:pt-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default ServiceDetail;
