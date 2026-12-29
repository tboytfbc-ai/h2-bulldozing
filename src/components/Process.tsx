const STEPS = [
  {
    label: "Tell us about your project",
    title: "Share your plans.",
    body: "Give us the location, type of work and approximate timeline.",
  },
  {
    label: "Discuss the details",
    title: "Review the site.",
    body: "We'll follow up to talk through the conditions, scope and next steps.",
  },
  {
    label: "Plan the work",
    title: "Agree on the scope.",
    body: "Review the estimate and schedule before committing to work.",
  },
];

export function Process() {
  return (
    <section id="process" className="section darksection">
      <div className="inner">
        <p className="label">Get started</p>
        <h2 className="heading">From first call to finished groundwork.</h2>
        <p className="intro">
          Every property is different. We start with your goals and scope before
          discussing an estimate.
        </p>
        <div className="process">
          {STEPS.map((step) => (
            <article key={step.title} className="step">
              <strong>{step.label}</strong>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
