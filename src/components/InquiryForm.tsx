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
      <section id="inquiry" className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-md border border-amber/40 bg-white p-8 shadow-sm">
            <p className="font-display text-sm uppercase tracking-[0.24em] text-amber">
              Inquiry received
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase text-charcoal">
              Thanks for reaching out.
            </h2>
            <p className="mt-4 text-lg text-muted">
              We received your project inquiry. This is not a booking, and an estimate
              depends on the scope and site conditions. We will follow up to talk through
              next steps.
            </p>
            <p className="mt-4 text-muted">
              Prefer to talk now? Call{" "}
              <a href={PHONE_TEL} className="font-bold text-charcoal underline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <button
              type="button"
              className="mt-6 rounded-sm bg-charcoal px-5 py-3 font-bold text-paper hover:bg-slate"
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
    <section id="inquiry" className="bg-paper py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.24em] text-amber">
            Project inquiry
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase tracking-tight text-charcoal sm:text-5xl">
            Ready to move some dirt?
          </h2>
          <p className="mt-4 text-lg text-muted">
            Tell us what you&apos;re working on. A project inquiry is not a booking, and
            an estimate depends on the scope and site conditions.
          </p>
          <p className="mt-6 text-muted">
            Call{" "}
            <a href={PHONE_TEL} className="font-bold text-charcoal underline">
              {PHONE_DISPLAY}
            </a>{" "}
            if you would rather talk through the work first.
          </p>
        </div>
        <form
          name="h2-bulldozing-inquiry"
          method="POST"
          onSubmit={handleSubmit}
          className="rounded-md border border-charcoal/10 bg-white p-6 shadow-sm sm:p-8"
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
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-charcoal">
              Full Name
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={120}
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold text-charcoal">
              Phone
              <input
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold text-charcoal sm:col-span-2">
              Email
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                maxLength={180}
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold text-charcoal sm:col-span-2">
              Property Location / County / ZIP
              <input
                required
                name="location"
                maxLength={160}
                placeholder="Town, county, or ZIP"
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold text-charcoal">
              Property Type
              <select
                required
                name="property-type"
                defaultValue=""
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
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
            </label>
            <label className="block text-sm font-semibold text-charcoal">
              Approximate Timeline
              <select
                required
                name="timeline"
                defaultValue=""
                className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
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
            </label>
          </div>
          <fieldset id="service-needed" className="mt-5">
            <legend className="text-sm font-semibold text-charcoal">Service Needed</legend>
            <p className="mt-1 text-sm text-muted">Selected: {serviceSummary}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {SERVICE_OPTIONS.map((service) => {
                const checked = services.includes(service);
                return (
                  <label
                    key={service}
                    className={`flex cursor-pointer items-start gap-2 rounded-sm border px-3 py-2 text-sm ${
                      checked
                        ? "border-amber bg-amber/10"
                        : "border-charcoal/10 bg-paper"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service)}
                      className="mt-1"
                    />
                    <span>{service}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <label className="mt-5 block text-sm font-semibold text-charcoal">
            Project Details
            <textarea
              required
              name="details"
              rows={5}
              maxLength={3000}
              placeholder="Approximate acreage, access, planned work, and any other relevant details"
              className="mt-1 w-full rounded-sm border border-charcoal/15 bg-paper px-3 py-2.5 font-normal"
            />
          </label>
          {error ? (
            <p className="mt-4 text-sm font-semibold text-red-700" role="alert">
              {error}{" "}
              <a href={PHONE_TEL} className="underline">
                {PHONE_DISPLAY}
              </a>
            </p>
          ) : null}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 w-full rounded-sm bg-amber px-5 py-3.5 font-bold text-charcoal hover:bg-gold disabled:opacity-70"
          >
            {status === "submitting" ? "Sending inquiry…" : "Send project inquiry"}
          </button>
          <p className="mt-3 text-sm text-muted">
            We use your contact details to respond to your project inquiry. No payment is
            collected.
          </p>
        </form>
      </div>
    </section>
  );
}
