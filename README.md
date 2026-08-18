# Ronniegears Mobile Mechanic

One-page site for Ronniegears Mobile Mechanic, a mobile mechanic based at
Unit 2, Long Eaton, Nottingham NG10 1PL, covering a wide area of Nottingham.

Next.js 16 (App Router), React 19, TypeScript. No CSS framework, no client-side
JavaScript beyond React's own hydration, one Google font (Archivo). Deploys to
Vercel with no configuration.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## How the content works

Every word and every fact on the page lives in [`content/site.ts`](content/site.ts).
`app/page.tsx` contains no strings. To change the copy, change that one file.

Each claim in `site.ts` notes its source inline:

| Tag | Source |
| --- | --- |
| `[yell]` | the business's own Yell listing, read 18 Aug 2026 |
| `[google]` | the Google Business Profile facts supplied by the owner |
| `[review]` | quoted verbatim from a public review on the Yell listing |

**Nothing on this page is invented.** Facts the business has never published are
left off the page entirely rather than guessed, filled with a placeholder, or
apologised for in the copy. Customer reviews are verbatim, including the
reviewers' own spelling and punctuation; a truncated review is omitted rather
than completed.

## What the owner still needs to send

These are tracked in the `pending` export at the bottom of `content/site.ts`.
Until they arrive, the page simply does not mention them.

| Missing | Why it matters |
| --- | --- |
| The correct opening hours | Yell and Google disagree (see below). Only the shared "Open from 10am" is on the page |
| How far the free call out radius reaches | The strongest offer the business has and the page can only quote "a certain radius of Long Eaton" |
| The size of the Blue Light Card and student discounts | Published as existing, never as a figure |
| Labour rate, diagnostic fee, call out charge outside the radius, parts pricing | The commonest question a visitor has and the page cannot answer it |
| Warranty or guarantee on parts and labour | Nothing published mentions one |
| VAT registration and full trading name | Needed before the footer can carry them |
| Whether MOT work is arranged | Yell lists MOT Testing only as a related search, never as a service |
| Photographs of Ronnie, the van, or the work | The hero is lit instead of shot because there are none |
| A logo asset | The wordmark is set in type in the meantime |
| An email address | The page offers one phone number and nothing else, by the owner's choice |
| The old domain and the current Facebook page | ronniegearsmobilemechanic.co.uk no longer resolves and facebook.com/Ronniegearsmm is gone |

### The opening hours

Two published sources disagree and the conflict is unresolved:

- **Yell** publishes a full week: Mon, Tue, Thu, Fri, Sat 10:00-19:00,
  Sun 10:00-17:30, **Wednesday closed**
- **Google** shows a **17:00** close and an **opening on Wednesday**

They agree on one thing only, that the day starts at 10:00, so that is the only
hours fact the page states. Ask Ronnie which is right, then put the full week in
`location.hoursValue` and add `openingHoursSpecification` to the JSON-LD.

### The business name

Yell has **"Ronniegears Mobile Mechanic"**, Google has **"Ronnie gears mobile
mechanic"**. The page uses the Yell spelling, because that is the one the
business wrote itself in its own listing copy.

### The Google review snippets

The three Google reviews supplied with the brief are truncated mid-sentence, so
none of them is quoted. Two of the three reviewers left complete reviews on
Yell, and those complete versions are what the page carries.

## Structured data

`app/layout.tsx` emits `AutoRepair` JSON-LD: name, description, phone, postal
address, area served and the site URL.

It deliberately carries **no `aggregateRating` and no `review` array**. The 5.0
from 11 ratings is real, but it was earned on Yell, and republishing a third
party's reviews as this business's own structured data is against Google's
local-business review policy. The eleven reviews are on the page instead, quoted
verbatim and attributed to the listing they came from. If Ronnie later collects
reviews directly, they can be marked up.

It carries no `openingHoursSpecification` either, because the two published
sources disagree. Do not add one without asking him which week is right.

## Design

The visual system is recorded in [`DESIGN.md`](DESIGN.md). The direction
contract for this build sits in an HTML comment at the top of `<body>` in
`app/layout.tsx` and survives into the production output.

The short version: the house dark-professional canon shared with the owner's
sibling trade sites, diverged only by its accent, Trent green. There are no
photographs of this business and stock imagery was refused, so the first
viewport is lit rather than shot: `public/worklight.svg` is an authored
seven-stop light with its grain baked in and its pool squashed to an ellipse,
thrown from low and right like a cordless work light stood on a driveway.
`public/worklight-close.svg` is the same light, centred and turned down, behind
the closing phone number.

Where the photographed sibling sites put a photograph along the foot of the
first viewport, this one puts the four facts a stranger can check: 5.0 from 11
ratings, 12+ years, NVQ Level 3, fully insured.
