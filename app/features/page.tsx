import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "↗",
    title: "Your training, in one place",
    description: "Save workout notes in a personal training history. Revisit what you did and keep your effort connected to the bigger picture.",
    detail: "Workout log",
    tone: "mint",
  },
  {
    number: "02",
    icon: "◷",
    title: "A rhythm that fits your week",
    description: "Set your usual training days and build a routine that feels realistic. Your schedule gives every session a place in your week.",
    detail: "Weekly routine",
    tone: "blue",
  },
  {
    number: "03",
    icon: "✦",
    title: "A home for your race goals",
    description: "Add competitions, dates, and distances to your calendar. Keep upcoming events visible as you work toward race day.",
    detail: "Competition calendar",
    tone: "violet",
  },
  {
    number: "04",
    icon: "⌁",
    title: "Progress you can follow",
    description: "Save race times and review results by distance. Premium monitoring turns your saved results into a clear progress chart.",
    detail: "Race monitoring",
    tone: "gold",
  },
];

export default function FeaturesPage() {
  return (
    <main className="info-page">
      <section className="info-hero container">
        <p className="section-kicker">TOOLS FOR YOUR TRAINING JOURNEY</p>
        <h1>Everything you need<br />to <span>keep moving forward.</span></h1>
        <p className="info-hero-copy">
          PaceUp brings your workouts, routine, competitions, and race results together—so it&apos;s easier to see the work behind every goal.
        </p>
        <Link className="button button-primary" href="/auth/signup">Create your free account <span aria-hidden="true">→</span></Link>
      </section>

      <section className="info-feature-section container" aria-label="PaceUp features">
        <div className="info-feature-grid">
          {features.map(feature => (
            <article className={`info-feature-card info-feature-${feature.tone}`} key={feature.number}>
              <div className="info-feature-top">
                <span>{feature.number}</span>
                <span className="info-feature-icon" aria-hidden="true">{feature.icon}</span>
              </div>
              <p className="info-feature-detail">{feature.detail}</p>
              <h2>{feature.title}</h2>
              <p className="info-feature-description">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="info-callout container">
        <div>
          <p className="section-kicker">YOUR PACE. YOUR PROGRESS.</p>
          <h2>Start with one session.<br /><span>Build from there.</span></h2>
          <p>Log your first workout and give your training a place to grow.</p>
        </div>
        <Link className="button button-primary" href="/auth/signup">Get started <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
