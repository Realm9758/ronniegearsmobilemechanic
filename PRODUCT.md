# Product

<!-- impeccable:product-schema 1 -->

A one-page site for Ronniegears Mobile Mechanic, a real mobile mechanic working
out of Long Eaton and covering Nottingham. The business goes to the car, so the
site exists to get a stranded or busy driver to ring the number.

## Platform

web

## Stack

Next.js 16 App Router, React 19, TypeScript, deployed to Vercel. Specified by
the user in the original request, and the same stack as the eight sibling
local-trade sites that came before this one.

## Users

A driver in and around Long Eaton, Nottingham whose car will not start, is
making a noise it did not make yesterday, or is due a service they have no time
to sit in a waiting room for. They are often standing next to the car with a
phone in one hand, on a mobile connection, deciding between this number and the
next one in the search results. Vans as well as cars: one review is from a van
owner, and the service list names van repairs.

A second, smaller audience: people who have used Ronnie before and want the
number again quickly.

## Product Purpose

Get the visitor to call 07849 241208. Nothing on the page competes with that.

Success is a phone call. The page has to make a stranger believe, within a few
seconds, that a real, insured, experienced mechanic will actually turn up where
the car is sitting.

## Positioning

The mechanic comes to the car; the car never has to be recovered to a garage.
The business publishes three things a neighbouring listing could not truthfully
copy: 12+ years of experience, an NVQ Level 3 in Vehicle Maintenance (City and
Guilds), and free call-outs within a certain radius of Long Eaton. Its standing
is 5.0 from 11 ratings, every one of them five stars.

## Operating Context

- Mobile trade. There is no waiting room, no reception and no bay. The unit
  address is a base, not a place customers are invited to.
- The work happens on a driveway, a works car park or the side of a road, often
  at the end of a day. One review records the mechanic arriving on time and
  staying till very late; another records a repair finished 45 minutes after
  he turned up.
- Quotes are free and carry no obligation. Parts are frequently sourced by the
  mechanic, and reviewers repeatedly mention the price being lower than a rival
  quote.
- Discounts are offered to Blue Light Card holders (NHS, Armed Forces and so on)
  and to university students. Long Eaton sits between Nottingham and Derby, with
  a large student population either side.

## Capabilities and Constraints

Services the business itself publishes, in its own order: Brakes and Clutches,
Brakes Repairs, Battery Servicing, Car Diagnostics, Car Electrics, Car Repairs,
Car Servicing, Clutch Repairs, Diesel Engines, Diesel Fuel Injection, Engine
Diagnostics, Exhaust Systems, Oil Change, Petrol Engines, Vehicle Inspection,
Van Repairs.

Confirmed contact and hours:

- **Phone:** 07849 241208. Phone is the only contact route on the page; the
  user chose this over a form or a WhatsApp link on 18 Aug 2026.
- **Base:** Unit 2, Long Eaton, Nottingham NG10 1PL.
- **Hours (Google, current):** open 10:00, closes 17:00, closed today's
  equivalent of Wednesday until 10:00 Wed. The Google profile the user supplied
  gives partial hours only.
- **Hours (Yell, older):** Mon, Tue, Thu, Fri, Sat 10:00-19:00; Sun
  10:00-17:30; Wed closed.

The two sources disagree on the closing time and on Wednesday. This is
unresolved and listed as pending. The only fact both sources agree on is that
the day starts at 10:00, so "Open from 10am" is the only hours statement on the
page. No weekly schedule is published anywhere on the site, and the JSON-LD
carries no `openingHoursSpecification`.

Explicitly undecided: prices, labour rate, call-out charge, warranty, VAT
registration, the radius of the free call-out area, an email address, a logo,
and a domain name.

## Brand Commitments

- **Name:** "Ronniegears Mobile Mechanic" (Yell). The Google profile is styled
  "Ronnie gears mobile mechanic". The mechanic is Ronnie; reviewers use his
  first name throughout.
- **The business's own words**, from its Yell overview, which is the only
  self-written copy that survives: "Mobile mechanic bringing the garage to
  you.", "Fully Insured And Free, No Obligation Quotes.", "Covering a wide area
  of Nottingham with free call outs within a certain radius of Long Eaton."
- **Standing preference: the house canon.** This is the ninth site in the
  family and the fifth built in the dark professional canon, after Showroom
  Shine, CJ Valeting, M&A Auto Service and A V Car Mobile Mechanic. On the four
  occasions the direction has been offered cleanly, the user has taken the
  canon exit every time. Direction is still put to them before building,
  because they use the exit deliberately.
- **Accent: Trent green**, chosen by the user from three offered on 18 Aug
  2026, and the only thing separating this build from its four canon siblings'
  champagne gold, claret, signal amber and Spode cobalt.
- **Craft bar:** the user's own showroomdetailing and CJValeting builds.
- **No photography exists** and stock imagery is refused, so the first viewport
  is lit rather than shot.

## Evidence on Hand

- **Yell listing** (yell.com/biz/ronniegears-mobile-mechanic-nottingham-10195283),
  read 18 Aug 2026: business overview, service list, opening hours, credentials,
  and 11 customer reviews with names and dates. Rating 5.0 from 11 ratings, all
  five stars.
- **Google Business Profile** facts supplied by the user: address, phone,
  partial hours, and three review snippets. The snippets are truncated
  mid-sentence and are therefore not quoted anywhere; two of the three match a
  Yell review by the same person.
- **Credential:** Vehicle Maintenance, NVQ Level 3 (City and Guilds of London
  Institute), listed under Credentials on Yell.
- **Dead assets:** the business's old website ronniegearsmobilemechanic.co.uk no
  longer resolves, and its old Facebook page facebook.com/Ronniegearsmm is gone.
  A newer Facebook page exists at facebook.com/61563145655545 but is not
  publicly readable.
- **Absent, and not to be invented:** any photograph, logo, price, guarantee,
  response time, email address or domain.

## Product Principles

1. **One action.** The number is the page. Every section ends pointing at it.
2. **Nothing may be invented.** Every word and fact lives in `content/site.ts`
   with its source noted inline; `app/page.tsx` holds no strings. Facts nobody
   published are omitted, not placeheld.
3. **Reviews are verbatim**, typos and all. Truncated ones are omitted rather
   than completed.
4. **Credentials over adjectives.** Insured, NVQ Level 3, 12+ years, 5.0 from 11
   ratings. These are checkable; "professional service" is not.
5. **Kerbside first.** The visitor is outdoors on a phone. Mobile is the real
   design target, not a breakpoint to survive.

## Accessibility & Inclusion

Read on a phone, outdoors, in daylight, often in a hurry. Text contrast is held
well above 4.5:1 on the dark ground, the call action is reachable without
scrolling and again at the foot, and the phone number is real text as well as a
link so it can be copied or read aloud.
