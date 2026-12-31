import { GroomingHero } from "@/components/sections/GroomingHero";
import { Card } from "@/components/ui/Card";
import { GroomingServicesSection } from "@/components/sections/GroomingServicesSection";
import { TrimNote } from "@/components/sections/TrimNote";
import { AddOnsSection } from "@/components/sections/AddOnsSection";
import { Gallery } from "@/components/sections/Gallery";
import { PricingInfoSection } from "@/components/sections/PricingInfoSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { Reveal } from "@/components/ui/Reveal";
import { getAllTestimonials } from "@/sanity/lib/testimonials";
import { getFaqsByCategory } from "@/sanity/lib/faqs";
import { getBlogPosts } from "@/sanity/lib/blog";
import { getGroomingServicesSection } from "@/sanity/lib/groomingPage";

export const revalidate = 60;

export default async function GroomingPage() {
  const [testimonials, faqs, blogPosts, servicesSection] = await Promise.all([
    getAllTestimonials(),
    getFaqsByCategory("grooming"),
    getBlogPosts(),
    getGroomingServicesSection(),
  ]);
  return (
    <>
      <GroomingHero />

      <Reveal>
        <section className="flex items-center justify-center px-lg py-7xl">
          <div className="flex w-full max-w-[1240px] flex-col items-start gap-lg sm:flex-row sm:items-stretch">
            <Card
              variant="medium"
              icon="location"
              title="Choose your location"
              description="Toronto, Mississauga or Scarborough. (Scarborough takes requests by phone — see below.)"
              className="w-full sm:flex-1"
            />
            <Card
              variant="medium"
              icon="paw"
              title="Tell us about your pet"
              description="Breed, size and temperament through a short form, so the right groomer is ready for them."
              className="w-full sm:flex-1"
            />
            <Card
              variant="medium"
              icon="calendar"
              title="We confirm directly"
              description="A real person reviews your request and confirms your spot. No bots, no guessing."
              className="w-full sm:flex-1"
            />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <GroomingServicesSection {...servicesSection} />
      </Reveal>

      <Reveal>
        <TrimNote />
      </Reveal>

      <Reveal>
        <AddOnsSection />
      </Reveal>
      <Reveal>
        <Gallery />
      </Reveal>
      <Reveal>
        <PricingInfoSection />
      </Reveal>
      <Reveal>
        <Testimonials testimonials={testimonials} />
      </Reveal>
      <Reveal>
        <FAQSection items={faqs} />
      </Reveal>
      <Reveal>
        <CTABanner
          heading="Ready to request your appointment?"
          description="We review your request on the same day, and we usually respond within 24 hours to let you know about our availability."
          phoneLabel="or call 416-904-2652"
          phoneNumber="+14169042652"
        />
      </Reveal>
      <Reveal>
        <BlogTeaser heading="Things to know about your pet's groom" posts={blogPosts.slice(0, 3)} />
      </Reveal>
    </>
  );
}
