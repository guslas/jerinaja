import { NextRequest, NextResponse } from "next/server";

const RATE_LIMIT_MAP = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 5;
const WINDOW_MS = 60_000;

function sanitize(input: unknown, maxLen = 400): string {
  if (typeof input !== "string") return "";
  return input.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const entry = RATE_LIMIT_MAP.get(ip);

  if (entry && now < entry.resetAt) {
    if (entry.count >= MAX_REQUESTS) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Coba lagi sebentar." },
        { status: 429 }
      );
    }
    entry.count += 1;
  } else {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const name = sanitize(body.name, 80);
  const whatsapp = sanitize(body.whatsapp, 25).replace(/[^0-9+]/g, "");
  const service = sanitize(body.service, 100);
  const deadline = sanitize(body.deadline, 40);
  const notes = sanitize(body.notes, 800);

  if (!name || !whatsapp || !service || !deadline) {
    return NextResponse.json(
      { error: "Nama, kontak WhatsApp, layanan, dan deadline wajib diisi." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Brief berhasil divalidasi.",
    data: { name, whatsapp, service, deadline, notes },
  });
}
