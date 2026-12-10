import Link from "next/link"
import games from "@/data/kids-games.json"
import KidsOffline from "@/components/kids-offline"

export const metadata = {
  title: "Kids",
  description:
    "Little learning games for toddlers and preschoolers. All taps and talking, and they work offline.",
  manifest: "/kids/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Kids Games" },
}

export default function Kids() {
  return (
    <>
      <KidsOffline />
      <Link className="back" href="/">
        ← Projects
      </Link>
      <p className="intro">
        Little learning games I made for my kid, for ages 2 to 5. Each one is
        all taps and talking, so there's no reading needed, and a wrong answer
        just gets a gentle nudge. They work offline too.
      </p>

      <section className="section">
        <h2 className="section__title">Games</h2>
        <div className="projects">
          {games.map((g) => (
            <a
              key={g.slug}
              className="card"
              href={`/kids/${g.slug}/index.html`}
            >
              <span className="card__head">
                <span className="card__emoji" aria-hidden="true">
                  {g.emoji}
                </span>
                <span className="card__title">{g.title}</span>
                <span className="card__arrow" aria-hidden="true">
                  →
                </span>
              </span>
              <span className="card__desc">{g.desc}</span>
              <span className="card__tags">
                {g.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </span>
            </a>
          ))}
        </div>
        <a className="more" href="/kids/play/index.html">
          Open the kids launcher →
        </a>
      </section>

      <section className="section">
        <h2 className="section__title">Play offline</h2>
        <p className="kids-note">
          Handy on a plane, in the car or anywhere without wifi.
        </p>
        <ol className="kids-steps">
          <li>
            While you&rsquo;re online, open the{" "}
            <a href="/kids/play/index.html">kids launcher</a> and start each
            game once. That saves them on the device.
          </li>
          <li>
            Add the launcher to your home screen (Share →{" "}
            <em>Add to Home Screen</em> on iPhone and iPad). It opens full
            screen with no address bar to wander off from.
          </li>
          <li>
            Turn on airplane mode and open it from the home screen to check it
            works.
          </li>
        </ol>
      </section>

      <section className="section">
        <h2 className="section__title">Tips for grown-ups</h2>
        <ul className="kids-steps">
          <li>
            The games talk, so turn the sound up or use kids&rsquo; headphones
            with a volume limit.
          </li>
          <li>
            To leave a game, press and hold 🏠 for a second. A quick tap does
            nothing, so little fingers can&rsquo;t leave by accident.
          </li>
          <li>
            On an iPad, <em>Guided Access</em> (Settings → Accessibility) keeps
            the game on screen. Triple-click the side button to turn it on.
          </li>
        </ul>
      </section>
    </>
  )
}
