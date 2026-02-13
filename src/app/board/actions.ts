"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { canManagePost, requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateUniquePostSlug } from "@/lib/slug";

const postSchema = z.object({
  title: z.string().trim().min(2).max(120),
  content: z.string().trim().min(10).max(10000),
});

const idSchema = z.object({
  postId: z.string().min(1),
});

export async function createPostAction(formData: FormData) {
  const user = await requireUser("/board/new");
  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    redirect("/board/new?error=invalid_input");
  }

  const slug = await generateUniquePostSlug(parsed.data.title);
  const post = await prisma.post.create({
    data: {
      title: parsed.data.title,
      content: parsed.data.content,
      slug,
      authorId: user.id,
      status: "PUBLISHED",
    },
    select: { slug: true },
  });

  redirect(`/board/${post.slug}`);
}

export async function updatePostAction(formData: FormData) {
  const user = await requireUser("/board");
  const parsedPost = postSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });
  const parsedId = idSchema.safeParse({
    postId: formData.get("postId"),
  });

  if (!parsedPost.success || !parsedId.success) {
    redirect("/board?error=invalid_input");
  }

  const post = await prisma.post.findUnique({
    where: { id: parsedId.data.postId },
    select: { id: true, authorId: true, slug: true },
  });

  if (!post || !canManagePost(user, post.authorId)) {
    redirect("/board?error=forbidden");
  }

  await prisma.post.update({
    where: { id: post.id },
    data: {
      title: parsedPost.data.title,
      content: parsedPost.data.content,
    },
  });

  redirect(`/board/${post.slug}`);
}

export async function deletePostAction(formData: FormData) {
  const user = await requireUser("/board");
  const parsedId = idSchema.safeParse({
    postId: formData.get("postId"),
  });

  if (!parsedId.success) {
    redirect("/board?error=invalid_input");
  }

  const post = await prisma.post.findUnique({
    where: { id: parsedId.data.postId },
    select: { id: true, authorId: true },
  });

  if (!post || !canManagePost(user, post.authorId)) {
    redirect("/board?error=forbidden");
  }

  await prisma.post.delete({ where: { id: post.id } });
  redirect("/board");
}
