import { GroomingServiceCard } from "@/components/ui/GroomingServiceCard";
import type { GroomingServicesSection as GroomingServicesSectionData } from "@/lib/data/groomingServices";
import { cn } from "@/lib/cn";

export function GroomingServicesSection({ heading, intro, services }: GroomingServicesSectionData) {
  // Three cards sit side by side; two or four pair up, so no card is left alone on a row.
  const columns = services.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2";

  return (
    <section className="flex items-center justify-center px-lg py-7xl">
      <div className="flex w-full max-w-[1240px] flex-col items-center gap-2xl">
        <div className="flex max-w-[716px] flex-col items-center gap-md text-center">
          <h2 className="font-serif text-h2 text-text-primary">{heading}</h2>
          <p className="font-sans text-body-lg text-text-primary">{intro}</p>
        </div>
        <div className={cn("grid w-full grid-cols-1 gap-2xl", columns, services.length === 3 && "lg:gap-lg")}>
          {services.map((service) => (
            <GroomingServiceCard
              key={service.id}
              service={service}
              ctaHref="/grooming-prices"
              ctaLabel="View Pricing"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
