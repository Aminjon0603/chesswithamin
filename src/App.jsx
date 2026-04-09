import heroArt from "./assets/hero.png";

const proofStats = [
  { value: "USCF 1800", label: "competitive background" },
  { value: "1:1 focus", label: "every session built around your games" },
  { value: "2 formats", label: "rapid or deeper positional work" },
];

const benefits = [
  {
    title: "Structured improvement",
    text: "Each session is designed around a purpose, so you leave knowing what to repeat, what to fix, and what to study next.",
  },
  {
    title: "Built for players under 1600",
    text: "The coaching stays practical and serious without drowning you in opening theory or vague motivational talk.",
  },
  {
    title: "Honest post-game review",
    text: "You get direct feedback on your decisions, your patterns, and the next change that will move your level forward.",
  },
];

const credentials = [
  "USCF 1800 competitive background",
  "Tournament player and arbiter experience",
  "Asian bronze medalist among players with disabilities",
  "Training built on calm written feedback",
];

const process = [
  "You message me on Instagram and tell me your current level.",
  "We choose the format that matches the kind of improvement you want.",
  "We play an online training game with real practical focus.",
  "You receive a structured review with key mistakes, strong moments, and next steps.",
];

const audience = [
  "Players rated roughly under 1600",
  "Players who want to understand positions instead of memorizing lines",
  "Players who lose move quality when the position gets messy",
  "Players who want feedback that is concrete, direct, and useful",
];

const formatCards = [
  {
    badge: "Fast practical feedback",
    title: "10+10 Rapid Session",
    description:
      "A sharp training game focused on cleaner choices, time management, and reducing random mistakes.",
    price: "$20",
    items: [
      "Online training game",
      "Feedback based on your current level",
      "Written post-game review",
      "Clear next-step advice",
    ],
  },
  {
    badge: "Deeper positional work",
    title: "15+10 Deep Session",
    description:
      "A slower session for planning, calculation, and understanding why strong moves make sense.",
    price: "$20",
    items: [
      "Online training game",
      "Extra positional focus",
      "Written post-game review",
      "Improvement direction you can reuse",
    ],
  },
];

const valueStack = [
  {
    title: "Think with a plan",
    text: "Learn how to spot the important features of a position instead of reacting move by move.",
  },
  {
    title: "Play with more calm",
    text: "Training is designed to reduce panic decisions and help you keep move quality under pressure.",
  },
  {
    title: "Review what matters",
    text: "After the game, we focus on decision quality, not just whether a move matched an engine line.",
  },
];

function App() {
  const year = new Date().getFullYear();
  const instagramUrl = "https://instagram.com/chesswithamin";

  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" />
          <span>
            ChessWithAmin
            <small>structured online chess training</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <a href="#why">Why it works</a>
          <a href="#about">About</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <a
          className="button button-secondary desktop-cta"
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
        >
          Instagram DM
        </a>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">Online chess training for players under 1600</span>
            <h1>Stop guessing and start understanding your decisions.</h1>
            <p className="hero-text">
              Practical one-on-one training for players who want honest feedback, clearer
              thinking, and a better way to improve after real games.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Message me on Instagram
              </a>
              <a className="button button-ghost" href="#about">
                Meet Amin
              </a>
            </div>

            <div className="proof-grid">
              {proofStats.map((item) => (
                <article className="proof-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="eyebrow">Session blueprint</span>
                <h2>Better moves come from better process.</h2>
              </div>

              <div className="hero-orbit">
                <div className="orbit-ring orbit-ring-large" />
                <div className="orbit-ring orbit-ring-small" />
                <img className="hero-art" src={heroArt} alt="Abstract chess training visual" />
              </div>

              <div className="session-steps">
                <span>Focus</span>
                <span>Play</span>
                <span>Review</span>
                <span>Improve</span>
              </div>
            </div>

            <aside className="mini-note">
              <span className="mini-note-label">Why players get stuck</span>
              <p>
                Most players do not need more random blitz. They need calmer choices,
                sharper review, and a clearer idea of what the position is asking for.
              </p>
            </aside>
          </div>
        </section>

        <section className="section-grid" id="why">
          <div className="section-intro">
            <span className="eyebrow">Why this works</span>
            <h2>Training that respects how improvement actually happens.</h2>
            <p>
              The goal is not to look busy. The goal is to help you make stronger
              decisions, understand your habits, and carry lessons into your next games.
            </p>
          </div>

          <div className="feature-grid">
            {benefits.map((item) => (
              <article className="feature-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split-section" id="about">
          <div className="story-card story-card-main">
            <span className="eyebrow">About Amin</span>
            <h2>Competitive experience, calm feedback, and a practical coaching style.</h2>
            <p>
              My name is Mukhammadamin, but you can call me Amin. I am originally from
              Tajikistan, where chess became a serious part of my life from an early age.
            </p>
            <p>
              I built my path through tournament play, arbiter work, and years of seeing
              what actually helps players improve beyond random online games.
            </p>
            <p>
              I am also an Asian bronze medalist among players with disabilities. After
              moving to the United States in 2022, I continued building this training
              format for players who want real direction and honest review.
            </p>
          </div>

          <div className="story-card story-card-side">
            <span className="eyebrow">Why train with me</span>
            <ul className="check-list">
              {credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-grid">
          <div className="section-intro">
            <span className="eyebrow">What you get</span>
            <h2>A session that keeps working even after the board is closed.</h2>
            <p>
              Each training block is designed to leave you with reusable ideas, not just a
              final result from one game.
            </p>
          </div>

          <div className="value-grid">
            {valueStack.map((item) => (
              <article className="value-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-grid">
          <div className="section-intro">
            <span className="eyebrow">How it works</span>
            <h2>Simple structure, serious feedback.</h2>
            <p>
              The process is straightforward so we can spend the real energy on your
              decision-making and improvement.
            </p>
          </div>

          <div className="process-grid">
            {process.map((item, index) => (
              <article className="process-card" key={item}>
                <span className="process-number">0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="audience-panel">
          <div className="section-intro compact">
            <span className="eyebrow">Who it is for</span>
            <h2>Best for players who want clarity instead of noise.</h2>
          </div>

          <ul className="audience-list">
            {audience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="section-intro">
            <span className="eyebrow">Session formats</span>
            <h2>Choose the pace that fits the kind of improvement you need.</h2>
            <p>
              Both formats include an online training game and written post-game feedback.
            </p>
          </div>

          <div className="pricing-grid">
            {formatCards.map((item) => (
              <article className="pricing-card" key={item.title}>
                <span className="pricing-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <strong className="price">{item.price}</strong>
                <ul className="check-list">
                  {item.items.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-panel">
          <div>
            <span className="eyebrow">Ready to train?</span>
            <h2>One honest review can give you more direction than dozens of random blitz games.</h2>
            <p>
              Reach out on Instagram, tell me your level, and we will choose the best
              format for your next session.
            </p>
          </div>

          <div className="cta-actions">
            <a
              className="button button-primary"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              Write to me on Instagram
            </a>
            <span>Payment: Zelle / PayPal</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {year} ChessWithAmin</p>
        <div>
          <span>Online chess training</span>
          <span>@chesswithamin</span>
          <span>Zelle / PayPal</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
