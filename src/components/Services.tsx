import { SERVICES } from "../data";

type ServicesProps = {
  onSelectService: (service: string) => void;
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm uppercase tracking-[0.24em] text-amber">Services</p>
        <h2 className="mt-2 font-display text-4xl uppercase tracking-tight text-charcoal sm:text-5xl">
          Big plans start with the ground.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Share the details of your project, whether it&apos;s a new build, clearing land
          or reshaping an existing property. We&apos;ll discuss the scope and availability.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.title)}
              className="group rounded-md border border-charcoal/10 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-amber hover:shadow-md"
            >
              <span className="font-display text-sm tracking-[0.2em] text-amber">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase text-charcoal group-hover:text-slate">
                {service.title}
              </h3>
              <p className="mt-2 text-muted">{service.description}</p>
              <span className="mt-4 inline-block text-sm font-bold text-charcoal">
                Select this service →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
