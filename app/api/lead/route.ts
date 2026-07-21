import { NextRequest, NextResponse } from "next/server";
import type { LeadFormData } from "@/lib/types";

// ─── In-memory store ──────────────────────────────────────────
// Persists across requests within a single server process.
// Cleared on every cold start / deploy — intentional for this demo.
//
// HOW TO SWAP IN A REAL DATABASE:
// 1. PostgreSQL (via Prisma):
//    - npm install prisma @prisma/client
//    - npx prisma init → define a Lead model in schema.prisma
//    - Replace the push() below with: await prisma.lead.create({ data: lead })
//
// 2. MongoDB (via Mongoose or native driver):
//    - npm install mongodb
//    - const client = new MongoClient(process.env.MONGODB_URI)
//    - await client.db("skillforge").collection("leads").insertOne(lead)
//
// 3. Supabase (Postgres + REST):
//    - npm install @supabase/supabase-js
//    - const { error } = await supabase.from("leads").insert([lead])
//
// In all cases, store connection strings in .env.local and NEVER in source.

interface StoredLead extends LeadFormData {
  id: string;
  receivedAt: string;
  ip: string | null;
}

const leads: StoredLead[] = [];

// ─── Validation helpers ───────────────────────────────────────
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function sanitize(str: unknown): string {
  if (typeof str !== "string") return "";
  return str.trim().slice(0, 1000); // cap length to prevent abuse
}

// ─── POST /api/lead ───────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const name = sanitize(body.name);
    const email = sanitize(body.email);
    const company = sanitize(body.company);
    const teamSize = sanitize(body.teamSize);
    const message = sanitize(body.message);

    // ── Server-side validation (never trust client-only checks) ──
    const errors: Record<string, string> = {};

    if (!name || name.length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }
    if (!email || !isValidEmail(email)) {
      errors.email = "Please provide a valid work email address.";
    }
    if (!company || company.length < 2) {
      errors.company = "Company name is required.";
    }
    if (!teamSize) {
      errors.teamSize = "Please select a team size.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { success: false, errors },
        { status: 422 }
      );
    }

    // ── Store submission ─────────────────────────────────────
    const lead: StoredLead = {
      id: crypto.randomUUID(),
      name,
      email,
      company,
      teamSize,
      message,
      receivedAt: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for") ?? null,
    };

    leads.push(lead);

    // Log to console so you can see it during development
    console.log(`[lead] New submission #${leads.length}:`, {
      id: lead.id,
      name: lead.name,
      email: lead.email,
      company: lead.company,
      teamSize: lead.teamSize,
      receivedAt: lead.receivedAt,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thanks! We'll be in touch within 24 hours.",
        id: lead.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[lead] POST error:", err);
    return NextResponse.json(
      { success: false, errors: { _root: "Server error — please try again." } },
      { status: 500 }
    );
  }
}

// ─── GET /api/lead — dev-only peek at stored leads ────────────
// REMOVE or add auth before production use.
export async function GET() {
  return NextResponse.json({
    count: leads.length,
    leads: leads.map((l) => ({ ...l, ip: "[redacted]" })),
  });
}
