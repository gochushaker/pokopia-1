import { prisma } from "@/lib/prisma";

function toSlug(input: string) {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u3131-\u318e\uac00-\ud7a3\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  return base || "post";
}

export async function generateUniquePostSlug(title: string) {
  const base = toSlug(title);
  let slug = base;

  for (let i = 0; i < 20; i += 1) {
    const exists = await prisma.post.findUnique({ where: { slug }, select: { id: true } });
    if (!exists) return slug;
    slug = `${base}-${Math.random().toString(36).slice(2, 7)}`;
  }

  return `${base}-${Date.now()}`;
}
