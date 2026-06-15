import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@clerk/nextjs/server";
import { createSession, getSession, listSessions } from "@/lib/db/sessions";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 80;
const MAX_SESSIONS_PER_PAGE = 50;

function normalizeField(value: unknown, fallback: string) {
  if (typeof value !== "string") {
    return fallback;
  }
  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    return fallback;
  }
  return normalized.slice(0, MAX_FIELD_LENGTH);
}

function normalizeOptionalField(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }
  const normalized = value.trim();
  if (!normalized) {
    return null;
  }
  return normalized.slice(0, MAX_FIELD_LENGTH);
}

function toPublicSession(session: {
  id: string;
  role: string;
  level: string;
  createdAt: Date;
}) {
  return {
    id: session.id,
    role: session.role,
    level: session.level,
    createdAt: session.createdAt.toISOString()
  };
}

function getBearerToken(req: NextRequest) {
  const authorization = req.headers.get("authorization");
  if (!authorization) {
    return null;
  }

  const [scheme, token] = authorization.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) {
    return null;
  }

  return token;
}

async function getUserId(req: NextRequest) {
  const token = getBearerToken(req);
  if (!token) {
    return null;
  }

  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Missing CLERK_SECRET_KEY");
  }

  const payload = await verifyToken(token, { secretKey });
  return typeof payload.sub === "string" ? payload.sub : null;
}

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = req.nextUrl;
    const sessionId = searchParams.get("id");
    if (sessionId) {
      const session = await getSession(sessionId, userId);
      if (!session) {
        return NextResponse.json({ error: "Session not found" }, { status: 404 });
      }
      return NextResponse.json({ session: toPublicSession(session) });
    }

    const requestedLimit = Number.parseInt(searchParams.get("limit") ?? "20", 10);
    const limit = Number.isNaN(requestedLimit)
      ? 20
      : Math.min(Math.max(requestedLimit, 1), MAX_SESSIONS_PER_PAGE);

    const sessions = await listSessions(userId, limit);
    return NextResponse.json({
      sessions: sessions.map((session) => toPublicSession(session))
    });
  } catch (err) {
    if (typeof err === "object" && err !== null && "reason" in err) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Error loading interview sessions", err);
    return NextResponse.json(
      { error: "Unable to load interview sessions" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);

    const role = normalizeField(body?.role, "general");
    const level = normalizeField(body?.level, "mid");
    const stripeSessionId = normalizeOptionalField(body?.stripeSessionId);

    const session = await createSession({ userId, role, level, stripeSessionId });

    return NextResponse.json(toPublicSession(session), { status: 201 });
  } catch (err) {
    if (typeof err === "object" && err !== null && "reason" in err) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (typeof err === "object" && err !== null && "code" in err && err.code === "P2002") {
      return NextResponse.json(
        { error: "This payment session is already linked to an interview." },
        { status: 409 }
      );
    }
    console.error("Error creating interview session", err);
    return NextResponse.json(
      { error: "Unable to create interview session" },
      { status: 500 }
    );
  }
}

