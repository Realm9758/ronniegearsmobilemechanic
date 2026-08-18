import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { contact, identity, meta } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const SITE_URL = "https://ronniegearsmobilemechanic.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: identity.name,
    title: meta.title,
    description: meta.description,
  },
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
  // Real once the site is live. Before there was a deployed address, no `url`
  // was published at all.
  url: SITE_URL,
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
  // Deliberately carries no `aggregateRating` and no `review` array. The
  // rating is real (5.0 from 11 ratings) but it was earned on Yell, and
  // republishing a third party's reviews as this business's own structured
  // data is against Google's local-business review policy. The eleven reviews
  // are on the page instead, quoted verbatim and attributed to the listing
  // they came from, which is better evidence anyway.
  //
  // No `openingHoursSpecification` either, because the two published sources
  // disagree on the closing time and on Wednesday.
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
