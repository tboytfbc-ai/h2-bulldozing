const DEFAULT_RELAY =
  "https://script.google.com/macros/s/AKfycbzakW7d4cCia25nhYPIAPNmhFduf5LA15vm1-cJxwzT30aKthbzubWLvrMoZKiSIzzD/exec";

const RELAY_SECRET_PATTERN = /^[0-9a-f]{64}$/;
const RELAY_ID_PATTERN = /^[a-zA-Z0-9-]{1,80}$/;

type RelayEnv = {
  RELAY_URL?: string;
  RELAY_SECRET?: string;
};

function relayAccepted(status: number, body: string): boolean {
  const trimmed = body.trim();
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as { ok?: unknown };
      if (parsed.ok === false) return false;
      if (parsed.ok === true) return true;
    } catch {
      return false;
    }
  }
  return status >= 200 && status < 400;
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function formatBody(payload: Record<string, unknown>): string {
  const labels: Array<[string, string]> = [
    ["name", "Name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["location", "Location"],
    ["property-type", "Property type"],
    ["timeline", "Timeline"],
    ["service", "Services"],
    ["details", "Details"],
    ["summary", "Summary"],
  ];
  const rows = labels
    .map(([key, label]) => {
      const value = payload[key];
      if (value === undefined || value === null || value === "") return null;
      return `${label}: ${String(value)}`;
    })
    .filter((row): row is string => Boolean(row));
  return rows.join("\n").slice(0, 10_000);
}

export async function sendRelay(env: RelayEnv, payload: Record<string, unknown>): Promise<boolean> {
  const secret = env.RELAY_SECRET;
  if (!secret || !RELAY_SECRET_PATTERN.test(secret)) {
    console.error("Mail relay secret is missing or invalid");
    return false;
  }

  const idCandidate = typeof payload.id === "string" ? payload.id : "";
  const inner = {
    ts: Math.floor(Date.now() / 1000),
    id: RELAY_ID_PATTERN.test(idCandidate) ? idCandidate : crypto.randomUUID(),
    subject: String(payload.subject ?? "H2 Bulldozing project inquiry")
      .replace(/[\r\n]+/g, " ")
      .trim()
      .slice(0, 150),
    body: formatBody(payload),
  };
  const payloadString = JSON.stringify(inner);
  const envelope = {
    payload: payloadString,
    sig: await hmacSha256Hex(secret, payloadString),
  };
  if (JSON.stringify(envelope).length > 16_000) return false;

  const url = env.RELAY_URL || DEFAULT_RELAY;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(envelope),
      redirect: "follow",
    });
    const body = await response.text();
    const accepted = relayAccepted(response.status, body);
    if (!accepted) console.error("Mail relay rejected the message", response.status, body.slice(0, 180));
    return accepted;
  } catch (error) {
    console.error("Mail relay request failed", error instanceof Error ? error.message : "unknown error");
    return false;
  }
}
