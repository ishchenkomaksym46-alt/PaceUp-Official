import Link from "next/link";

const steps = [
  {
    number: "01",
    label: "MAKE IT YOURS",
    title: "Set up your training week",
    description: "Create an account and choose the days you usually train. Your schedule is a simple starting point—not a rulebook.",
    note: "A routine that starts with your real life.",
  },
  {
    number: "02",
    label: "SHOW UP",
    title: "Log the work you put in",
    description: "After a session, add a short note to your workout history. Keep the details that matter to you and build a record of your consistency.",
    note: "Every session has a place in your story.",
  },
  {
    number: "03",
    label: "PICK A GOAL",
    title: "Add a competition to your calendar",
    description: "Save a race name, date, and distance. Your upcoming competition gives your training a milestone to move toward.",
    note: "Turn a someday goal into a date on the calendar.",
  },
  {
    number: "04",
    label: "LOOK BACK, MOVE FORWARD",
    title: "Save results and follow your progress",
    description: "Record race times with your competition. With Premium monitoring, compare results by distance and see how your times change.",
    note: "Let your own results show how far you have come.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="info-page">
      <section className="info-hero info-hero-steps container">
        <p className="section-kicker">A SIMPLE WAY TO STAY ON TRACK</p>
        <h1>From the first workout<br />to <span>your next finish line.</span></h1>
        <p className="info-hero-copy">
          No complicated training plans to decode. PaceUp helps you capture your training, set a goal, and notice the progress you make along the way.
        </p>
        <Link className="button button-primary" href="/auth/signup">Start your journey <span aria-hidden="true">→</span></Link>
      </section>

      <section className="info-steps-section container" aria-label="How PaceUp works">
        <div className="info-steps-list">
          {steps.map(step => (
            <article className="info-step" key={step.number}>
              <div className="info-step-number">{step.number}</div>
              <div className="info-step-content">
                <p className="section-kicker">{step.label}</p>
                <h2>{step.title}</h2>
                <p className="info-step-description">{step.description}</p>
                <p className="info-step-note"><span aria-hidden="true">✦</span>{step.note}</p>
              </div>
              <span className="info-step-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="info-callout container">
        <div>
          <p className="section-kicker">READY WHEN YOU ARE</p>
          <h2>Your next step can be<br /><span>your first workout.</span></h2>
          <p>Make an account and start building a training history that belongs to you.</p>
        </div>
        <Link className="button button-primary" href="/auth/signup">Join PaceUp <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
