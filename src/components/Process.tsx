const STEPS = [
  {
    title: "Share your plans.",
    body: "Give us the location, type of work and approximate timeline.",
  },
  {
    title: "Review the site.",
    body: "We'll follow up to talk through the conditions, scope and next steps.",
  },
  {
    title: "Agree on the scope.",
    body: "Review the estimate and schedule before committing to work.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-slate py-16 text-paper sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm uppercase tracking-[0.24em] text-amber">Process</p>
        <h2 className="mt-2 font-display text-4xl uppercase tracking-tight sm:text-5xl">
          From first call to finished groundwork.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-paper/75">
          Every property is different. We start with your goals and scope before
          discussing an estimate.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-md border border-white/10 bg-charcoal p-6">
              <span className="font-display text-4xl text-amber">0{index + 1}</span>
              <h3 className="mt-3 font-display text-2xl uppercase">{step.title}</h3>
              <p className="mt-2 text-paper/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
