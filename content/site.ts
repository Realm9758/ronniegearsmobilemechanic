/**
 * Every word and every fact on the site lives here. Nothing may be invented.
 * Each claim notes its source inline:
 *   [yell]    the business's own Yell listing, read 18 Aug 2026:
 *             yell.com/biz/ronniegears-mobile-mechanic-nottingham-10195283
 *   [google]  the Google Business Profile facts supplied by the client
 *   [review]  quoted verbatim from a public review on the [yell] listing
 *
 * Three things about the evidence that the page deliberately does not paper
 * over:
 *
 * 1. Opening hours conflict. [yell] publishes a full week (Mon, Tue, Thu, Fri,
 *    Sat 10:00-19:00; Sun 10:00-17:30; Wed closed). [google] shows a 17:00
 *    close and an opening on Wednesday, which contradicts both the closing
 *    time and the Wednesday. The only thing both sources agree on is that the
 *    day starts at 10:00, so that is the only hours fact on the page. The full
 *    week is in `pending` for the owner to confirm.
 *
 * 2. The business name is written two ways: "Ronniegears Mobile Mechanic" on
 *    [yell] and "Ronnie gears mobile mechanic" on [google]. The Yell spelling
 *    is used because it is the one the business wrote itself in its own
 *    listing copy.
 *
 * 3. The three Google review snippets the client supplied are truncated
 *    mid-sentence. They are not quoted anywhere. Two of the three are the same
 *    reviewers who left complete reviews on [yell], and those complete versions
 *    are what the page carries.
 *
 * No photograph of this business exists anywhere that could be verified, and
 * stock imagery is refused, so the first viewport is lit rather than shot.
 */

export const identity = {
  name: "Ronniegears Mobile Mechanic", // [yell]
  shortName: "Ronniegears", // for the topbar under 700px
  category: "Mobile mechanic", // [yell] category is "Mobile Mechanics"
} as const;

export const contact = {
  phoneDisplay: "07849 241208", // [google]
  phoneHref: "tel:+447849241208",
  addressLine: "Unit 2, Long Eaton, Nottingham NG10 1PL", // [google]
  addressParts: {
    street: "Unit 2",
    locality: "Long Eaton",
    town: "Nottingham",
    postcode: "NG10 1PL",
    region: "Nottinghamshire",
    country: "GB",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ronnie%20gears%20mobile%20mechanic%2C%20Long%20Eaton%2C%20Nottingham%20NG10%201PL",
  mapsLabel: "Open in Google Maps",
} as const;

export const rating = {
  score: "5.0", // [yell]
  scoreValue: 5,
  best: 5,
  count: "11", // [yell]: 11 ratings, every one of them five stars
  countLabel: "11 ratings", // [yell]
  label: "Rating",
} as const;

export const hero = {
  nameLines: ["Ronniegears", "Mobile Mechanic"] as string[],
  // Both halves are published: the [yell] category and the [google] locality.
  subLine: "Mobile mechanic · Long Eaton, Nottingham",
  // Sentence one is the business's own [yell] overview, word for word.
  // Sentence two is the free-call-out line from the same overview, tightened
  // but not extended. No promise is made about how fast anyone arrives.
  tagline:
    "Mobile mechanic bringing the garage to you. Free call outs within a certain radius of Long Eaton, and free, no obligation quotes.",
  callCta: "Call 07849 241208", // the number is [google]
  secondaryCta: "What Ronnie fixes",
  // The credential band pinned to the foot of the first viewport. Every cell
  // is a checkable fact from [yell], not an adjective.
  credentials: [
    { label: "Rated", value: "5.0", note: "11 ratings" },
    { label: "On the tools", value: "12+ years", note: "Own listing" },
    { label: "Qualified", value: "NVQ Level 3", note: "Vehicle Maintenance" },
    { label: "Cover", value: "Fully insured", note: "Own listing" },
  ] as { label: string; value: string; note: string }[],
} as const;

export const promise = {
  // All three are the business's own [yell] overview copy, split into the
  // three separate things it actually promises. Nothing is added.
  heading: "How it works",
  items: [
    {
      title: "The garage comes to you",
      body: "Ronnie drives to wherever the car has stopped. It never has to be recovered to a workshop.",
    },
    {
      title: "Free, no obligation quotes",
      body: "Ring and describe what the car is doing. A quote costs nothing and commits you to nothing.",
    },
    {
      title: "Free call outs near Long Eaton",
      body: "Within a certain radius of Long Eaton the call out itself is free. Ring and ask where you sit.",
    },
  ],
} as const;

export const services = {
  heading: "What Ronnie fixes",
  // Every one of the sixteen names below is copied from the Products &
  // Services list the business publishes on [yell]. The four group headings
  // are editorial arrangement of that same list and assert nothing new: no
  // price, no turnaround, no guarantee and no capability the listing does not
  // name. The list is deliberately presented as an index rather than as
  // sixteen written-up descriptions, because writing sixteen descriptions
  // would mean inventing fifteen of them.
  groups: [
    {
      title: "Diagnostics & electrics",
      items: [
        "Car Diagnostics",
        "Engine Diagnostics",
        "Car Electrics",
        "Battery Servicing",
      ],
    },
    {
      title: "Brakes & clutches",
      items: ["Brakes and Clutches", "Brakes Repairs", "Clutch Repairs"],
    },
    {
      title: "Engines & fuel",
      items: [
        "Petrol Engines",
        "Diesel Engines",
        "Diesel Fuel Injection",
        "Exhaust Systems",
      ],
    },
    {
      title: "Servicing & repairs",
      items: [
        "Car Servicing",
        "Car Repairs",
        "Oil Change",
        "Vehicle Inspection",
        "Van Repairs",
      ],
    },
  ] as { title: string; items: string[] }[],
  footnote: "Something not on this list? Ring and ask.",
} as const;

export const area = {
  heading: "Where Ronnie comes out to",
  // [yell], verbatim: "Covering a wide area of Nottingham with free call outs
  // within a certain radius of Long Eaton." No town list is published
  // anywhere, so no town list appears here. The radius is not published
  // either, and is not guessed.
  lead: "Covering a wide area of Nottingham, with free call outs within a certain radius of Long Eaton.",
  baseLabel: "Based at",
  baseValue: "Unit 2, Long Eaton, Nottingham NG10 1PL", // [google]
  footnote: "Not sure whether you are in the free call out radius? Ring and ask.",
} as const;

export const discounts = {
  // [yell], verbatim: "Discounts Available For Blue Light Card Holders (NHS,
  // Armed Forces etc) and Uni Students!" The size of the discount is not
  // published and is not invented.
  heading: "Discounts",
  lead: "Discounts are available for Blue Light Card holders (NHS, Armed Forces and so on) and for university students.",
  note: "Mention it when you ring.",
} as const;

export const reviews = {
  heading: "What people say",
  // All eleven public reviews from [yell], verbatim, including each
  // reviewer's own spelling, punctuation and line breaks. Nothing is
  // corrected, shortened or completed. Yell shows reviewers under an
  // abbreviated handle rather than a full name, so that is what appears here.
  // Every one of the eleven is a five-star review; [yell] shows no others.
  // Each carries its source on the page: an unattributed quote is the one
  // block of this page a reader cannot check for themselves.
  source: "Yell review",
  entries: [
    {
      title: "New injector",
      quote:
        "Ronnie's a great guy, went out of his way, I had had a quote from another mobile mechanic who wanted to charge me around £500, he kept saying he would let me know when he could fix my car but in the end I contacted Ronnie and 3 days later he came round checked out my car and confirmed it was the injector, that same day I ordered it it arrived two days later, the next day Ronnie fitted me in at the end of the day, 45mins after turning up my car was fixed and running smoothly.\nI highly recommend Ronnie, polite easy to chat to and great price, for the two times he came out and the time spent on the car, around 1hr.40mins cost me £65 plus £180 for the injector. He explained more also.\nRonnie thank you so much I will definitely use you again for any issues I have with my car.",
      name: "JohnM-4362",
      date: "21 Jul 2022",
    },
    {
      title: "Simply the best!",
      quote:
        "Excellent all round service. Ronnie was professional, courteous and reliable.\nHe worked quickly and efficiently to repair my van. If you want a mobile mechanic who'll get the job done: then Ronnie's your man.",
      name: "PeterM-3018",
      date: "09 Jun 2022",
    },
    {
      title: "Mini clubman 2008",
      quote: "Excellent service\nA++\nWould definitely recommend this mechanic",
      name: "JulieC-1130",
      date: "31 Mar 2022",
    },
    {
      title: "Fantastic mechanic!",
      quote:
        "This gentleman was fantastic. He did my pads and breaks and made it look so simple and was very reasonably priced! I'm a single woman and have always been anxious about mechanics but he was so polite, friendly and personable and I would definitely highly recommend him.",
      name: "SianB-143",
      date: "01 Feb 2022",
    },
    {
      title: "Excellent, professional service . Really happy with work done.",
      quote:
        "Excellent Service .\nRonnie was their as said on time ,reliable.\nHad the job done quickly and professionally.\nDefinetly will use the service's again .\nGreat job ,thank's.",
      name: "StephenH-1218",
      date: "12 Nov 2021",
    },
    {
      title: "Really good service",
      quote:
        "Ronnie does a really thoroughly professional job. I'm really impressed with his work and my family have also used Ronnie's machanical services and work.",
      name: "JohnM-4601",
      date: "25 Oct 2021",
    },
    {
      title: "Very good service, would recommend!",
      quote:
        "Fast and efficient, would definitely recommend to others. Got me out of a situation and provided useful tips/info. Good prices too.",
      name: "DanielH-688",
      date: "30 Aug 2021",
    },
    {
      title: "Great bloke and brilliant mechanic highly recommend",
      quote:
        "What can I say he has done a job for me taken 2 days he arrived on time and stayed till very late. Excellent work done and absolute top bloke and very reasonable priced.\nI will recommend him all the time and personally I wont use anybody apart from him. Work completed when he said it would be.\nThanks ronnie you are a top man and really excellent work.",
      name: "MichaelH-2900",
      date: "13 Jun 2021",
    },
    {
      title: "Professional.value for money.reliable.",
      quote:
        "I have used Ronnie for over two years now he always does a great job and is great value as nothing is to much trouble well worth giving a call.",
      name: "WilliamP-258",
      date: "10 May 2021",
    },
    {
      title: "Fantastic!",
      quote:
        "Ronnie has always been fantastic, with great knowledge of the vehicle, able to source parts inexpensively- would recommend to anyone.",
      name: "JamesB-853343",
      date: "08 May 2021",
    },
    {
      title: "Quality Macanic",
      quote:
        "Great mechanic & Super reliable.\nI love the fact that he comes to your house.\nVery knowledgeable, helpful, friendly & fantastic value for money.\nI can't recommend highly enough",
      name: "PeterjM",
      date: "07 May 2021",
    },
  ] as { title: string; quote: string; name: string; date: string }[],
  // [yell] shows every one of the eleven reviews at five stars.
  footnote:
    "Eleven reviews on Ronnie's Yell listing, every one of them five stars.",
} as const;

export const location = {
  heading: "How to reach Ronnie",
  lead: "One number, answered by Ronnie himself. Tell him what the car is doing and where it is sitting.",
  phoneLabel: "Phone",
  hoursLabel: "Hours",
  // The only hours fact both published sources agree on. See the file header.
  hoursValue: "Open from 10am",
  addressLabel: "Based at",
  qualificationLabel: "Qualification",
  // [yell], under Credentials, verbatim.
  qualificationValue: "Vehicle Maintenance, NVQ Level 3",
  qualificationNote: "City and Guilds of London Institute",
  directionsLabel: "Directions",
} as const;

export const booking = {
  heading: "Get Ronnie out to the car",
  lead: "It does not have to move for him to get to it.",
  smallprint: [
    "Ronniegears Mobile Mechanic, Unit 2, Long Eaton, Nottingham NG10 1PL.",
  ],
} as const;

export const meta = {
  title: "Ronniegears Mobile Mechanic · Long Eaton, Nottingham",
  description:
    "Mobile mechanic covering a wide area of Nottingham, with free call outs within a certain radius of Long Eaton. Diagnostics, brakes, clutches, servicing and van repairs at your door. 12+ years experience, NVQ Level 3, fully insured, rated 5.0 from 11 ratings. Call 07849 241208.",
} as const;

/**
 * Facts the business has never published anywhere that could be verified.
 * They are simply absent from the page, never filled with a placeholder and
 * never guessed. Listed in the README so the owner knows what to send.
 */
export const pending = [
  "The correct opening hours. Yell publishes Mon, Tue, Thu, Fri, Sat 10:00-19:00, Sun 10:00-17:30 and Wednesday closed; the Google profile shows a 17:00 close and an opening on Wednesday. Only the shared 10:00 start is on the page",
  "How far the free call out radius around Long Eaton actually reaches",
  "The size of the Blue Light Card and student discounts",
  "Any labour rate, diagnostic fee, call out charge outside the free radius, or parts pricing",
  "Any warranty or guarantee on parts and labour",
  "Whether the business is VAT registered, and its trading name in full",
  "Whether MOT work is arranged, since Yell lists MOT Testing only as a related search and not as a service",
  "Photographs of Ronnie, the van, or the work",
  "A logo asset",
  "An email address",
  "Whether the old domain ronniegearsmobilemechanic.co.uk can be recovered, and which Facebook page is current",
] as const;
