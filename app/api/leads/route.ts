import { NextResponse } from "next/server";
import { Resend } from "resend";

// Env vars required:
// RESEND_API_KEY, RESEND_FROM, LEADS_TO_EMAIL

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  businessName?: string;
  practiceName?: string;
  sector?: string;
  typeOfBusiness?: string;
  typeOfPractice?: string;
  message?: string;
  sourcePage?: string;
  hp?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: LeadPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  if (body.hp && body.hp.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const sector = body.sector?.trim();
  const sourcePage = body.sourcePage?.trim();
  const businessName = body.businessName?.trim() || body.practiceName?.trim();
  const typeOfBusiness = body.typeOfBusiness?.trim() || body.typeOfPractice?.trim();
  const message = body.message?.trim() || "";

  if (!name) {
    return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 });
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Valid email is required." }, { status: 400 });
  }

  if (!businessName) {
    return NextResponse.json(
      { ok: false, error: "Business or practice name is required." },
      { status: 400 }
    );
  }

  if (!sector) {
    return NextResponse.json({ ok: false, error: "Sector is required." }, { status: 400 });
  }

  if (!sourcePage) {
    return NextResponse.json({ ok: false, error: "Source page is required." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json(
      { ok: false, error: "Missing RESEND_API_KEY." },
      { status: 500 }
    );
  }

  const from = process.env.RESEND_FROM || "Road2Resolve Digital <onboarding@resend.dev>";
  const to = (process.env.LEADS_TO_EMAIL || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (to.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Missing LEADS_TO_EMAIL." },
      { status: 500 }
    );
  }

  const timestamp = new Date().toISOString();

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Phone", body.phone?.trim() || "-"],
    ["Business / Practice", businessName],
    ["Sector", sector],
    ["Type", typeOfBusiness || "-"],
    ["Message", message || "-"],
    ["Source page", sourcePage],
    ["Timestamp", timestamp]
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#111827;">
      <h2 style="margin:0 0 16px;">New lead submission</h2>
      <table style="border-collapse:collapse;font-size:14px;">${htmlRows}</table>
    </div>
  `;

  try {
    const resend = new Resend(resendApiKey);
    await resend.emails.send({
      from,
      to,
      subject: `New Lead — ${sector} — ${businessName}`,
      html
    });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { ok: false, error: "Email delivery failed." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
