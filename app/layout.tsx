import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { contact, identity, meta, rating, reviews } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export const viewport: Viewport = {
  themeColor: "#0b0f0d",
};

const contract = `<!--
THESIS: A mobile mechanic's page whose whole argument is checkable. It refuses the stock blue-and-red MOT-banner template and it refuses the breakdown-industry stock photograph of a smiling man in hi-vis beside an open bonnet, because this business has no photographs and none may be invented.
OWN-WORLD: Graphite ground run a degree green, hairline rules as the only structural device, Trent green rationed to the call action, the stars, the rules under headings and the phone number. Wide-stretched Archivo caps against plain sentence-case body. Flat depth, no cards outside the review column.
STORY: A driver standing beside a car that will not start reads four checkable credentials before anything else, sees sixteen named jobs, reads eleven five-star reviews written by real customers, and rings.
FIRST VIEWPORT: 92svh graphite lit by one LED work light stood low and right. Name lockup left, sub-line, the business's own promise, filled green call button and ghost services button; a four-cell hairline credential band pinned along the foot carrying 5.0, 12+ years, NVQ Level 3 and fully insured. Sticky bar holds the number throughout.
FORM: Category standard, the standing exit, user-chosen 18 Aug 2026 over the roll and three alternates. Seed key c4b89cb0, assigned index 4 (Nottingham head-badge), superseded by the pin. Craft bar: the user's own showroomdetailing and CJValeting builds.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: identity.name,
  description:
    "Mobile mechanic covering a wide area of Nottingham, with free call outs within a certain radius of Long Eaton.",
  telephone: "+447849241208",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.addressParts.street,
    addressLocality: contact.addressParts.locality,
    addressRegion: contact.addressParts.region,
    postalCode: contact.addressParts.postcode,
    addressCountry: contact.addressParts.country,
  },
  areaServed: {
    "@type": "City",
    name: "Nottingham",
  },
  // Real figures from the business's own Yell listing: 5.0 from 11 ratings.
  // No aggregateRating would be published here without them, and no opening
  // hours are published at all, because the two sources disagree on the
  // closing time and on Wednesday.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: rating.score,
    reviewCount: rating.count,
    bestRating: "5",
  },
  review: reviews.entries.map((entry) => ({
    "@type": "Review",
    name: entry.title,
    reviewBody: entry.quote,
    author: { "@type": "Person", name: entry.name },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={archivo.variable}>
      <body>
        <span hidden dangerouslySetInnerHTML={{ __html: contract }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
