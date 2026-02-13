"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { clearSessionCookie, setSessionCookie, signSession } from "@/lib/session";

const signupSchema = z.object({
  email: z.email(),
  username: z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/),
  password: z.string().min(8).max(100),
  next: z.string().optional(),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
  next: z.string().optional(),
});

function safeNextPath(nextPath?: string) {
  if (!nextPath || !nextPath.startsWith("/")) {
    return "/board";
  }
  return nextPath;
}

export async function signupAction(formData: FormData) {
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    username: formData.get("username"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    redirect("/auth/signup?error=invalid_input");
  }

  const { email, username, password, next } = parsed.data;
  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
    select: { id: true },
  });

  if (existing) {
    redirect("/auth/signup?error=already_exists");
  }

  const user = await prisma.user.create({
    data: {
      email,
      username,
      passwordHash: await hashPassword(password),
    },
    select: { id: true, username: true, role: true },
  });

  const token = await signSession({
    userId: user.id,
    username: user.username,
    role: user.role,
  });

  await setSessionCookie(token);
  redirect(safeNextPath(next));
}

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    redirect("/auth/login?error=invalid_input");
  }

  const { email, password, next } = parsed.data;
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, username: true, role: true, passwordHash: true, isBanned: true },
  });

  if (!user || user.isBanned) {
    redirect("/auth/login?error=invalid_credentials");
  }

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    redirect("/auth/login?error=invalid_credentials");
  }

  const token = await signSession({
    userId: user.id,
    username: user.username,
    role: user.role,
  });

  await setSessionCookie(token);
  redirect(safeNextPath(next));
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/");
}
