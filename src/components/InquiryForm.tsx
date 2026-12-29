import { type FormEvent, useEffect, useMemo, useState } from "react";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PROPERTY_TYPES,
  SERVICE_OPTIONS,
  TIMELINES,
} from "../data";

type InquiryFormProps = {
  selectedServices: string[];
};

type Status = "idle" | "submitting" | "success" | "error";

const DEFAULT_EMAIL_RELAY_URL =
  "https://script.google.com/macros/s/AKfycbzakW7d4cCia25nhYPIAPNmhFduf5LA15vm1-cJxwzT30aKthbzubWLvrMoZKiSIzzD/exec";

function inquiryPayload(formData: FormData): Record<string, string> {
  const payload: Record<string, string> = {};
  formData.forEach((value, key) => {
    const next = String(value);
    payload[key] = payload[key] ? `${payload[key]}, ${next}` : next;
  });

  const services = payload["service[]"] ?? payload.service ?? "";
  payload.source = "H2 Bulldozing";
  payload["form-name"] = "h2-bulldozing-inquiry";
  payload.subject = "H2 Bulldozing project inquiry";
  payload.summary = services
    ? `H2 Bulldozing dozing inquiry: ${services}`
    : "H2 Bulldozing dozing inquiry";
  if (services) {
    payload.service = services;
  }

  return payload;
}

export function InquiryForm({ selectedServices }: InquiryFormProps) {
  const [services, setServices] = useState<string[]>(selectedServices);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setServices((current) => {
      const next = new Set(current);
      selectedServices.forEach((service) => next.add(service));
      return Array.from(next);
    });
  }, [selectedServices]);

  const serviceSummary = useMemo(
    () => (services.length ? services.join(", ") : "None selected"),
    [services],
  );

  function toggleService(service: string) {
    setServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (services.length === 0) {
      setError("Select at least one service so we know what you need.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const botField = String(formData.get("bot-field") ?? "");

    if (botField !== "") {
      setStatus("success");
      form.reset();
      setServices([]);
      return;
    }

    setStatus("submitting");

    const relayUrl =
      import.meta.env.VITE_EMAIL_RELAY_URL || DEFAULT_EMAIL_RELAY_URL;
    const payload = inquiryPayload(formData);

    try {
      await fetch(relayUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      setStatus("success");
      form.reset();
      setServices([]);
    } catch {
      setStatus("error");
      setError("We could not send the inquiry. Please call us and we will take the details.");
    }
  }

  useEffect(() => {
    if (status === "success") {
      document.getElementById("inquiry")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [status]);

  if (status === "success") {
    return (
      <section id="inquiry" className="section">
        <div className="inner">
          <div className="panel success-panel">
            <p className="label">Inquiry received</p>
            <h2 className="heading">Thanks for reaching out.</h2>
            <p>
              We received your project inquiry. This is not a booking, and an estimate
              depends on the scope and site conditions. We will follow up to talk through
              next steps.
            </p>
            <p>
              Prefer to talk now? Call{" "}
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => setStatus("idle")}
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="inquiry" className="section">
      <div className="inner estimate">
        <aside>
          <p className="label">Project inquiry</p>
          <h2 className="heading">Ready to move some dirt?</h2>
          <p>
            Tell us what you&apos;re working on. A project inquiry is not a booking, and
            an estimate depends on the scope and site conditions.
          </p>
          <div className="contactbox">
            <p>
              Call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> if you would rather
              talk through the work first.
            </p>
          </div>
        </aside>
        <form
          name="h2-bulldozing-inquiry"
          method="POST"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="source" value="H2 Bulldozing" />
          <input type="hidden" name="form-name" value="h2-bulldozing-inquiry" />
          <input type="hidden" name="subject" value="H2 Bulldozing project inquiry" />
          <p className="hidden">
            <label>
              Leave this field blank
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          {services.map((service) => (
            <input key={service} type="hidden" name="service[]" value={service} />
          ))}
          <div className="fields">
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                required
                name="name"
                autoComplete="name"
                maxLength={120}
              />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
              />
            </div>
            <div className="field full">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                required
                name="email"
                type="email"
                autoComplete="email"
                maxLength={180}
              />
            </div>
            <div className="field full">
              <label htmlFor="location">Property Location / County / ZIP</label>
              <input
                id="location"
                required
                name="location"
                maxLength={160}
                placeholder="Town, county, or ZIP"
              />
            </div>
            <div className="field">
              <label htmlFor="property-type">Property Type</label>
              <select
                id="property-type"
                required
                name="property-type"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a property type
                </option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="timeline">Approximate Timeline</label>
              <select
                id="timeline"
                required
                name="timeline"
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a timeline
                </option>
                {TIMELINES.map((timeline) => (
                  <option key={timeline} value={timeline}>
                    {timeline}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <fieldset id="service-needed" className="service-needed">
            <legend>Service Needed</legend>
            <p className="service-summary">Selected: {serviceSummary}</p>
            <div className="service-options">
              {SERVICE_OPTIONS.map((service) => {
                const checked = services.includes(service);
                return (
                  <label
                    key={service}
                    className={checked ? "service-option checked" : "service-option"}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service)}
                    />
                    <span>{service}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="field full details-field">
            <label htmlFor="details">Project Details</label>
            <textarea
              id="details"
              required
              name="details"
              rows={5}
              maxLength={3000}
              placeholder="Approximate acreage, access, planned work, and any other relevant details"
            />
          </div>
          {error ? (
            <p className="form-error" role="alert">
              {error}{" "}
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </p>
          ) : null}
          <button
            type="submit"
            className="btn submit-btn"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending inquiry…" : "Send project inquiry"}
          </button>
          <p className="hint">
            We use your contact details to respond to your project inquiry. No payment is
            collected.
          </p>
        </form>
      </div>
    </section>
  );
}
