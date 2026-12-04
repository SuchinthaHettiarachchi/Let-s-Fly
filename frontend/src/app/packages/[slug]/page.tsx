import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/layout/CtaBand";
import { PackageHeader } from "@/components/package/PackageHeader";
import { PackageGallery } from "@/components/package/PackageGallery";
import { PackageTabs, type Tab } from "@/components/package/PackageTabs";
import { OverviewPanel } from "@/components/package/OverviewPanel";
import { ItineraryPanel } from "@/components/package/ItineraryPanel";
import { InclusionsPanel } from "@/components/package/InclusionsPanel";
import { PaymentPanel } from "@/components/package/PaymentPanel";
import { MessageSection } from "@/components/contact/MessageSection";
import { RelatedPackages } from "@/components/package/RelatedPackages";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import type { Package } from "@/data/packages";
import { durationLabel, formatLKR } from "@/lib/package-format";
import { getPackageBySlug } from "@/lib/package-api";

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return {};
  return {
    title: pkg.title,
    description: `${durationLabel(pkg)} from ${formatLKR(pkg.price)} per person. ${pkg.overview?.summary ?? ""}`.trim(),
  };
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const overview = pkg.overview ?? {
    summary: `Explore our ${pkg.title} package. Contact us for the latest availability and itinerary details.`,
    highlights: [],
  };
  const tabs: Tab[] = [{ id: "overview", label: "Overview", content: <OverviewPanel overview={overview} /> }];
  if (pkg.itinerary) {
    tabs.push({
      id: "itinerary",
      label: "Itinerary",
      content: <ItineraryPanel itinerary={pkg.itinerary} days={pkg.days} nights={pkg.nights} />,
    });
  }

  if (pkg.inclusions) {
    tabs.push({ id: "inclusions", label: "Inclusions & Exclusions", content: <InclusionsPanel inclusions={pkg.inclusions} /> });
  }
  tabs.push({ id: "payment", label: "Payment Methods", content: <PaymentPanel payment={pkg.payment} /> });

  return (
    <>
      <Container className="flex flex-col gap-6 pt-8">
        <div className="animate-rise">
          <PackageHeader pkg={pkg} />
        </div>
        <div className="animate-rise [animation-delay:120ms]">
          <PackageGallery images={pkg.gallery ?? (pkg.image ? [pkg.image] : [])} title={pkg.title} />
        </div>
      </Container>

      <Container className="pt-8 pb-8 sm:pb-16 lg:pb-24">
        <div className="min-w-0 animate-rise [animation-delay:240ms]">
          <PackageTabs tabs={tabs} />
        </div>
      </Container>

      <MessageSection
        subject={pkg.title}
        service="Tour package"
        inquiryCategory={pkg.category === "sri-lanka" ? "Travel Sri Lanka" : "Overseas Travel"}
        text={`Questions about ${pkg.title}, or want to change dates, hotels or the route? Send us a message and we'll tailor it for you.`}
      />

      <RelatedPackages items={await getRelatedPackages(pkg)} />
      <CtaBand tone="sand" />
      <MobileActionBar
        label="From, per person"
        value={formatLKR(pkg.price)}
        prefill={{ subject: pkg.title, service: "Tour package", destination: pkg.title, category: pkg.category === "sri-lanka" ? "Travel Sri Lanka" : "Overseas Travel" }}
      />
      <RevealOnScroll />
    </>
  );
}

async function getRelatedPackages(pkg: Package): Promise<Package[]> {
  const related = pkg.related ?? [];
  return (await Promise.all(related.map((slug) => getPackageBySlug(slug)))).filter((item): item is Package => Boolean(item));
}
