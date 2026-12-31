import { interests } from "@/data/content";

// Forwards homepage enquiries as JSON to LEADS_WEBHOOK_URL (for example a
// Zapier, Make or Google Apps Script webhook). Without it the form reports an
// error instead of silently dropping the lead.
const limits = { name: 100, email: 200, phone: 40, interest: 40, message: 2000 };

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled in: accept quietly, forward nothing.
  if (body.company_url) return Response.json({ ok: true });

  const lead = Object.fromEntries(
    Object.entries(limits).map(([key, max]) => {
      const value = body[key];
      return [key, typeof value === "string" ? value.trim().slice(0, max) : ""];
    }),
  );
  if (
    !lead.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ||
    !(interests as readonly string[]).includes(lead.interest)
  ) {
    return Response.json({ error: "Missing or invalid details" }, { status: 400 });
  }

  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) {
    console.error("LEADS_WEBHOOK_URL is not set; enquiry was not delivered.");
    return Response.json({ error: "Not configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : "unknown");
    return Response.json({ error: "Delivery failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
