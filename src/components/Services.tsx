import { SERVICES } from "../data";

type ServicesProps = {
  onSelectService: (service: string) => void;
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="section">
      <div className="inner">
        <p className="label">What we do</p>
        <h2 className="heading">Big plans start with the ground.</h2>
        <p className="intro">
          Share the details of your project, whether it&apos;s a new build, clearing land
          or reshaping an existing property. We&apos;ll discuss the scope and availability.
        </p>
        <div className="servicegrid">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              className="service"
              onClick={() => onSelectService(service.title)}
            >
              <div className="rule" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
