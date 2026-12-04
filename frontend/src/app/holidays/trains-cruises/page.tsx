import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JourneyList } from "@/components/holidays/JourneyList";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { journeyPerks } from "@/data/journeys";
import { getJourneys } from "@/lib/journey-api";

export const metadata: Metadata = {
  title: { absolute: "Train Tickets & Cruise Packages Sri Lanka | Let's Fly" },
  description:
    "Book scenic train journeys like Kandy to Ella, plus international cruise holidays. Reserved seats and cruise packages arranged by Let's Fly, Colombo.",
};

export default async function TrainsCruisesPage() {
  const dbJourneys = await getJourneys();
  const journeys = dbJourneys.map((journey) => ({
    id: journey.id,
    kind: journey.kind,
    label: journey.label,
    title: journey.name,
    text: journey.text,
    chips: journey.chips,
    price: journey.price,
    priceNote: journey.priceNote,
    image: journey.image,
    country: (journey.country === "Overseas"
      ? "Overseas"
      : journey.country === "Sri Lankan"
        ? "Sri Lankan"
        : undefined) as "Sri Lankan" | "Overseas" | undefined,
    startingPoint: journey.startingPoint,
    stops: journey.stops,
  }));

  return (
    <>
      <PageHero
        image="/images/banners/trainscruises.webp"
        crumbs={[{ label: "Home", href: "/" }, { label: "Trains & Cruise Adventures" }]}
        eyebrow="Scenic journeys"
        title="Scenic train tickets and cruise holiday packages"
        sub="Reserved train seats on scenic routes like Kandy to Ella, plus ocean cruise holidays across Asia and beyond."
      />

      <section className="py-8 sm:py-14 lg:py-20">
        <Container>
          <JourneyList journeys={journeys} />
        </Container>
      </section>

      <section className="bg-sand-50 py-8 sm:py-12 lg:py-14">
        <Container>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {journeyPerks.map((p, i) => (
              <li key={p.title} data-reveal={i * 100} className="flex items-start gap-4">
                <span className="flex size-11 flex-none items-center justify-center rounded-full bg-sun-400 text-navy-900">
                  <Icon name={p.icon} size={22} />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-h5">{p.title}</span>
                  <span className="text-small text-ink-600">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand tone="sand" />
      <RevealOnScroll />
    </>
  );
}
