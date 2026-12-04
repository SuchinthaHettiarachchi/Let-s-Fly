import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { getPackagesByCategory } from "@/lib/package-api";
import { getProjects } from "@/lib/project-api";
import { getVisaPublic } from "@/lib/visa-api";

const pages = [
  "", "/holidays/sri-lanka", "/holidays/outbound", "/holidays/trains-cruises", "/air-tickets", "/visa", "/rentals",
  "/projects", "/gallery", "/about", "/contact", "/faq", "/privacy", "/terms", "/refund-policy", "/gdpr",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [sriLanka, outbound, { visas }, projects] = await Promise.all([
    getPackagesByCategory("sri-lanka"),
    getPackagesByCategory("outbound"),
    getVisaPublic(),
    getProjects(),
  ]);
  return [
    ...pages,
    ...[...sriLanka, ...outbound].map((p) => `/packages/${p.slug}`),
    ...visas.map((v) => `/visa/${v.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({ url: siteUrl + path }));
}
