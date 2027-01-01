import { sendRelay } from "../_lib/relay";

type InquiryEnv = {
  RELAY_URL?: string;
  RELAY_SECRET?: string;
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const onRequestPost: PagesFunction<InquiryEnv> = async ({ request, env }) => {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid inquiry." }, 400);
  }

  if (String(body["bot-field"] ?? body.botField ?? "") !== "") {
    return json({ ok: true, mode: "ignored" });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  if (!name || !phone || !email) {
    return json({ error: "Name, phone, and email are required." }, 400);
  }

  const emailed = await sendRelay(env, {
    ...body,
    id: crypto.randomUUID(),
    subject: "H2 Bulldozing project inquiry",
    name,
    phone,
    email,
  });
  if (!emailed) {
    return json({ error: "The inquiry could not be sent. Please call us." }, 502);
  }
  return json({ ok: true });
};
