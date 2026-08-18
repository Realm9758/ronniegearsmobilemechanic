import {
  area,
  booking,
  contact,
  discounts,
  hero,
  identity,
  location,
  promise,
  rating,
  reviews,
  services,
} from "@/content/site";

const STAR_PATH =
  "M8 0.6l2.06 4.75 5.14.46-3.88 3.4 1.15 5.03L8 11.6l-4.47 2.64 1.15-5.03L.8 5.81l5.14-.46L8 .6z";

/**
 * Five stars filled to the real score. Every one of the eleven reviews is a
 * five-star review, so all five come out solid; the partial fill is kept in
 * the drawing anyway, because the score is read from the data and not from a
 * hardcoded row.
 */
function Stars({ idPrefix, label }: { idPrefix: string; label?: string }) {
  return (
    <span className="stars" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(Math.max(rating.scoreValue - i, 0), 1);
        const id = `${idPrefix}-star-${i}`;
        return (
          <svg
            key={i}
            className="starIcon"
            viewBox="0 0 16 16"
            role="presentation"
          >
            <defs>
              <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
                <stop offset={fill} stopColor="var(--trent)" />
                <stop offset={fill} stopColor="var(--hairline-strong)" />
              </linearGradient>
            </defs>
            <path d={STAR_PATH} fill={`url(#${id})`} />
          </svg>
        );
      })}
    </span>
  );
}

export default function Page() {
  return (
    <>
      <header className="topbar">
        <div className="container topbarInner">
          <a className="brandMark" href="#top">
            <span className="brandMarkFull">{identity.name}</span>
            <span className="brandMarkShort">{identity.shortName}</span>
          </a>
          <a className="btn btnPrimary btnSmall" href={contact.phoneHref}>
            {contact.phoneDisplay}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="heroLight" />

          <div className="heroInner">
            <div className="container heroGrid">
              <div>
                <h1 className="heroName rise rise-1">
                  {hero.nameLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h1>

                <p className="heroSub rise rise-2">{hero.subLine}</p>
                <p className="heroTagline rise rise-2">{hero.tagline}</p>

                <div className="heroActions rise rise-3">
                  <a className="btn btnPrimary" href={contact.phoneHref}>
                    {hero.callCta}
                  </a>
                  <a className="btn btnGhost" href="#services">
                    {hero.secondaryCta}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/*
            The photographed sibling sites put the owner's own work along the
            foot of the first viewport. There is none here, so the four
            checkable facts stand there instead. Each one is repeated in full
            further down the page; nothing is asserted here for the first time.
          */}
          <div className="credBand rise rise-4">
            <div className="container credBandInner">
              {hero.credentials.map((cell) => (
                <div className="credCell" key={cell.label}>
                  <p className="credLabel">{cell.label}</p>
                  <p className="credValue">
                    {cell.label === "Rated" ? (
                      <>
                        <Stars idPrefix="cred" />
                        <span>{cell.value}</span>
                        <span className="visuallyHidden">
                          {` out of ${rating.best}`}
                        </span>
                      </>
                    ) : (
                      cell.value
                    )}
                  </p>
                  <p className="credNote">{cell.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="container">
            <h2 className="sectionHead">{promise.heading}</h2>
            <div className="sectionBody">
              <div className="promiseList">
                {promise.items.map((item) => (
                  <article className="promiseItem" key={item.title}>
                    <h3 className="promiseTitle">{item.title}</h3>
                    <p className="promiseBody">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <h2 className="sectionHead">{services.heading}</h2>
            <div className="sectionBody">
              <div className="serviceGroups">
                {services.groups.map((group) => (
                  <div key={group.title}>
                    <h3 className="serviceGroupTitle">{group.title}</h3>
                    <ul className="serviceList">
                      {group.items.map((item) => (
                        <li className="serviceItem" key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="footnote">{services.footnote}</p>
            </div>
          </div>
        </section>

        <section className="section" id="area">
          <div className="container">
            <h2 className="sectionHead">{area.heading}</h2>
            <div className="sectionBody">
              <p className="areaLead">{area.lead}</p>
              <div className="areaBase">
                <span className="areaBaseLabel">{area.baseLabel}</span>
                <span className="areaBaseValue">{area.baseValue}</span>
              </div>
              <p className="footnote">{area.footnote}</p>
            </div>
          </div>
        </section>

        <section className="discountBand" id="discounts">
          <div className="container discountInner">
            <h2 className="sectionHead">{discounts.heading}</h2>
            <div>
              <p className="discountLead">{discounts.lead}</p>
              <p className="discountNote">{discounts.note}</p>
            </div>
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="container">
            <h2 className="sectionHead">{reviews.heading}</h2>
            <div className="sectionBody">
              <div className="reviewColumns">
                {reviews.entries.map((entry, i) => (
                  <figure className="reviewCard" key={entry.name}>
                    <div className="reviewTop">
                      <Stars
                        idPrefix={`review-${i}`}
                        label={`${rating.score} out of ${rating.best}`}
                      />
                      <span className="reviewDate">{entry.date}</span>
                    </div>
                    <h3 className="reviewTitle">{entry.title}</h3>
                    <blockquote className="reviewQuote">
                      {entry.quote}
                    </blockquote>
                    <figcaption className="reviewName">
                      {entry.name}
                      <span className="reviewSource">{reviews.source}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="footnote">{reviews.footnote}</p>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <h2 className="sectionHead">{location.heading}</h2>
            <div className="sectionBody">
              <p className="lead">{location.lead}</p>
              <dl className="locationGrid">
                <div className="locationCell">
                  <dt>{location.phoneLabel}</dt>
                  <dd>
                    <a className="locationStrong" href={contact.phoneHref}>
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="locationCell">
                  <dt>{location.hoursLabel}</dt>
                  <dd>
                    <span className="locationStrong">
                      {location.hoursValue}
                    </span>
                  </dd>
                </div>
                <div className="locationCell">
                  <dt>{location.qualificationLabel}</dt>
                  <dd>
                    <span className="locationStrong">
                      {location.qualificationValue}
                    </span>
                    <span className="locationNote">
                      {location.qualificationNote}
                    </span>
                  </dd>
                </div>
                <div className="locationCell">
                  <dt>{location.addressLabel}</dt>
                  <dd>
                    {contact.addressLine}
                    <span className="locationNote">
                      <a
                        className="textLink"
                        href={contact.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {contact.mapsLabel}
                      </a>
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="booking">
          <div className="bookingLight" />
          <div className="container">
            <h2 className="sectionHead">{booking.heading}</h2>
            <p className="bookingLead">{booking.lead}</p>
            <a className="bookingPhone" href={contact.phoneHref}>
              {contact.phoneDisplay}
            </a>
            <p className="bookingHours">{location.hoursValue}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          {booking.smallprint.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </footer>
    </>
  );
}
