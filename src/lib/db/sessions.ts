import { prisma } from "./client";

export async function createSession(input: {
  userId: string;
  role: string;
  level: string;
  stripeSessionId?: string | null;
}) {
  const session = await prisma.interviewSession.create({
    data: {
      userId: input.userId,
      role: input.role,
      level: input.level,
      stripeSessionId: input.stripeSessionId ?? null
    }
  });

  return session;
}

export async function getSession(id: string, userId: string) {
  const session = await prisma.interviewSession.findFirst({
    where: { id, userId }
  });

  return session;
}

export async function listSessions(userId: string, limit = 20) {
  const session = await prisma.interviewSession.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit
  });

  return session;
}

