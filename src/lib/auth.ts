import { UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearSessionCookie,
  getSessionCookie,
  SessionPayload,
  verifySession,
} from "@/lib/session";

export type CurrentUser = {
  id: string;
  email: string;
  username: string;
  role: UserRole;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export async function getCurrentSession() {
  const token = await getSessionCookie();
  if (!token) return null;

  try {
    return await verifySession(token);
  } catch {
    await clearSessionCookie();
    return null;
  }
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const session = await getCurrentSession();
  if (!session) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, username: true, role: true, isBanned: true },
  });

  if (!user || user.isBanned) {
    await clearSessionCookie();
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  };
}

export async function requireUser(nextPath = "/board") {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/auth/login?next=${encodeURIComponent(nextPath)}`);
  }
  return user;
}

export function canManagePost(user: SessionPayload | CurrentUser, authorId: string) {
  const userId = "id" in user ? user.id : user.userId;
  return userId === authorId || user.role === "ADMIN" || user.role === "MODERATOR";
}
