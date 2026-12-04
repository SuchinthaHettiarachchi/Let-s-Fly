import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getHomeAbout } from "@/lib/home-about-api";
import { CountUp } from "./CountUp";

const reviewerAvatars = [
  "/images/people/reviewer-1.jpg",
  "/images/people/reviewer-2.jpg",
  "/images/people/reviewer-3.jpg",
];

export async function AboutIntro() {
  const content = await getHomeAbout();
  return (
    <section className="py-8 sm:py-16 lg:py-20">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-[72px]">
        <div data-reveal className="relative">
          {/* Brand film: plays silently on a loop, with no play button or controls. */}
          <video
            src={content.video}
            poster={content.videoPoster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Let's Fly.lk brand film"
            className="block aspect-video w-full rounded-2xl bg-navy-900 object-cover shadow-lf-md"
          />
          <div className="absolute -bottom-7 right-4 flex animate-float items-center gap-3.5 rounded-xl bg-white px-5 py-4 shadow-lf-md sm:-right-6">
            <div className="flex">
              {reviewerAvatars.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={38}
                  height={38}
                  className={`size-[38px] rounded-full border-2 border-white bg-sand-200 object-cover ${i ? "-ml-2.5" : ""}`}
                />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-small font-semibold">{content.ratingScore} on Google</span>
              <span className="text-caption font-normal text-ink-400">from {content.ratingCount} reviews</span>
            </div>
          </div>
        </div>

        <div data-reveal="150" className="flex flex-col gap-5">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2>{content.heading}</h2>
          <p className="text-lead text-ink-600">{content.paragraph}</p>
          <div className="mt-2.5 mb-2 grid grid-cols-3 gap-3 sm:gap-4">
            {content.stats.map((s) => (
              <div
                key={s.label}
                className="group relative flex flex-col gap-0.5 overflow-hidden rounded-xl bg-sand-50 p-3 transition-[translate,background-color,box-shadow] duration-300 ease-lf hover:-translate-y-1 hover:bg-white hover:shadow-lf-card-hover sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-ocean-600 transition-transform duration-300 group-hover:scale-x-100"
                />
                <CountUp
                  value={s.value}
                  className="num text-stat text-ocean-600 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="text-small text-ink-600">{s.label}</span>
              </div>
            ))}
          </div>
          <ButtonLink href="/about" variant="primary" size="lg" icon="arrow_forward" className="self-start">
            About Us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
