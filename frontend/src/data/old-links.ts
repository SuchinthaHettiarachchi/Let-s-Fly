/**
 * Pages from the old letsfly.lk (Hostinger builder) and where they live now, so Google results and
 * shared links keep working. Taken from its sitemap on 4 Dec 2026.
 */
const moved: Record<string, string[]> = {
  "/air-tickets": [
    "book-flights", "airline-and-partners", "singapore-airline-tickets", "cathay-pacific-tokyo-flight-ticket",
    "flight-tickets-to-malaysia", "flight-tickets-to-new-york-with-gulf-air", "delhi-round-trip-with-sri-lankan-airlines",
    "hyderabad-is-just-a-flight-away-with-indigo-airlines", "indigo-airlines-round-trip-to-bangalore",
    "indigo-airlines-round-trip-to-chennai", "kuala-lumpur-is-just-one-flight-away",
    "round-trip-flight-to-japan-with-cathay-pacific", "round-trip-to-ahmedabad-with-indigo-airlines",
    "round-trip-to-mumbai-with-srilankan-airlines",
  ],
  "/holidays/outbound": [
    "tour-planning-and-packages", "04-nights-in-dubai", "3-magical-nights-in-maldives-male",
    "3-nights-in-hanoi-and-da-nang", "7-nights-in-vietnam", "7-nights-in-vietnam1", "baiyoke-sky-hotel",
    "bangkok-adventures-waiting-", "bangkok-and-krabi-holiday-deal", "bangkok-and-pattaya-tour",
    "bangkok-and-pattaya-tour-package", "bangkok-your-way-", "china-on-your-travel-list-", "china-tour-package",
    "china-tour-package1", "china-travel-package", "dubai-tour-package",
    "experience-the-beauty-of-vietnam-in-5-unforgettable-nights", "kuala-lumpur-in-3-nights-sounds-perfect-",
    "malaysia-awaits-you", "malaysia-tour-package", "new-zealand-calling-", "singapore-airline-tour-package",
    "singapore-in-4-nights-lets-go-",
  ],
  "/holidays/sri-lanka": ["hotel-booking-and-exclusive-deals", "the-other-corner-habarana", "the-radh-hotel"],
  "/visa": [
    "visa-services", "parent-visa-process", "visit-your-child-in-beautiful-italy-", "your-child-in-australia-",
    "your-kid-is-in-australia-and-youre-planning-the-visit-",
  ],
  "/rentals": ["transfers"],
  "/contact": ["travel-insurance", "pay-services"],
  "/": ["travel-services", "social-page"],
};

export const oldLinks = [
  // The Chinese version is gone: drop /zh, then the rules below finish the job.
  { source: "/zh", destination: "/", permanent: true },
  { source: "/zh/:path*", destination: "/:path*", permanent: true },
  ...Object.entries(moved).flatMap(([destination, slugs]) =>
    slugs.map((slug) => ({ source: `/${slug}`, destination, permanent: true })),
  ),
];
