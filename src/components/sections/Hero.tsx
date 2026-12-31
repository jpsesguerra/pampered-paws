import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { Highlight } from "@/components/ui/Highlight";
import { Reveal } from "@/components/ui/Reveal";
import type { HomeBanner } from "@/lib/data/homeBanner";
import type { HeroPhotos } from "@/sanity/lib/homePage";

// Each paw starts closer to the eyebrow text and animates outward to its resting
// spot, tilting slightly further on the way before settling into its final angle.
const PAWS = {
  left: { src: "https://res.cloudinary.com/du0witbcr/image/upload/v1782664994/pampered-paws/icons/ball-2.svg", toRot: -30, fromX: 40, fromRot: -20 },
  right: { src: "https://res.cloudinary.com/du0witbcr/image/upload/v1782665000/pampered-paws/icons/ball-3.svg", toRot: 33, fromX: -40, fromRot: 45 },
};

function EyebrowPaw({ side }: { side: keyof typeof PAWS }) {
  const paw = PAWS[side];
  return (
    <img
      src={paw.src}
      alt=""
      aria-hidden
      className="ball-expand pointer-events-none size-8 shrink-0 sm:size-10"
      style={
        {
          "--ball-from-x": `${paw.fromX}px`,
          "--ball-from-y": "0px",
          "--ball-from-rot": `${paw.fromRot}deg`,
          "--ball-to-rot": `${paw.toRot}deg`,
        } as React.CSSProperties
      }
    />
  );
}

function Subtitle({ text, highlight }: { text: string; highlight: string }) {
  const start = text.indexOf(highlight);
  if (!highlight || start === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, start)}
      <Highlight wrap>{highlight}</Highlight>
      {text.slice(start + highlight.length)}
    </>
  );
}

export function Hero({ banner, photos }: { banner: HomeBanner; photos: HeroPhotos }) {
  return (
    <section className="relative flex flex-col items-center gap-3xl overflow-hidden px-lg pt-xl pb-3xl sm:gap-6xl sm:py-6xl lg:gap-7xl lg:py-7xl">
      <div className="relative z-10 flex w-full max-w-[1240px] flex-col items-center gap-lg sm:gap-s+">
        <Reveal>
          <div className="flex items-center justify-center gap-xs sm:gap-sm">
            <EyebrowPaw side="left" />
            <span className="flex items-center gap-xs whitespace-nowrap font-sans text-label-default uppercase tracking-[0.14em] text-text-primary max-[359px]:text-label-sm max-[359px]:tracking-[0.06em] sm:gap-sm sm:text-label-lg sm:tracking-[0.18em]">
              {banner.eyebrowLeft}
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-text-primary" /> {banner.eyebrowRight}
            </span>
            <EyebrowPaw side="right" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="text-center font-serif text-[clamp(24px,8.2vw,48px)] font-semibold leading-[1.15] tracking-[-0.3px] text-text-primary lg:text-display-h1">
            <span className="block text-balance">{banner.headingLine1}</span>{" "}
            <span className="block text-balance">{banner.headingLine2}</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="max-w-[340px] text-balance text-center font-sans text-[18px] font-bold leading-[1.75] text-text-primary sm:max-w-none sm:text-[20px]">
            <Subtitle text={banner.subtitle} highlight={banner.subtitleHighlight} />
          </p>
        </Reveal>
        <Reveal delay={300}>
          <p className="max-w-[536px] text-center font-sans text-label-lg text-brand-neutral-lighter">
            {banner.intro}
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div className="flex flex-col items-center justify-center gap-lg sm:flex-row">
            <Button withIcon href="/request-an-appointment">
              Request An Appointment
            </Button>
            <SecondaryButton href="/grooming">See grooming services</SecondaryButton>
          </div>
        </Reveal>
      </div>
      <div className="relative z-10 grid w-full max-w-[1240px] grid-cols-1 gap-lg sm:grid-cols-[1fr_1.625fr_1fr] sm:items-stretch">
        <div
          className="hero-photo-in relative aspect-[331/478] w-full overflow-hidden rounded-[32px] bg-brand-secondary-light"
          style={{ animationDelay: "0ms" }}
        >
          <Image src={photos.left.src} alt={photos.left.alt} fill sizes="(min-width: 640px) 25vw, 100vw" className="object-cover" />
        </div>
        <div
          className="hero-photo-in relative aspect-[538/478] w-full overflow-hidden rounded-[32px] bg-brand-secondary-light"
          style={{ animationDelay: "300ms" }}
        >
          <Image src={photos.center.src} alt={photos.center.alt} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover" />
        </div>
        <div
          className="hero-photo-in relative aspect-[331/478] w-full overflow-hidden rounded-[32px] bg-brand-secondary-light"
          style={{ animationDelay: "150ms" }}
        >
          <Image src={photos.right.src} alt={photos.right.alt} fill sizes="(min-width: 640px) 25vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
