import { notFound, redirect } from "next/navigation";
import { updatePostAction } from "@/app/board/actions";
import { canManagePost, getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type EditBoardPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EditBoardPage({ params }: EditBoardPageProps) {
  const { slug } = await params;
  const [post, user] = await Promise.all([
    prisma.post.findUnique({
      where: { slug },
      select: { id: true, slug: true, authorId: true, title: true, content: true, status: true },
    }),
    getCurrentUser(),
  ]);

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  if (!user) {
    redirect(`/auth/login?next=${encodeURIComponent(`/board/${slug}/edit`)}`);
  }

  if (!canManagePost(user, post.authorId)) {
    redirect(`/board/${slug}`);
  }

  return (
    <section className="stack">
      <h1>게시글 수정</h1>
      <form action={updatePostAction} className="form-card">
        <input type="hidden" name="postId" value={post.id} />
        <label>
          제목
          <input name="title" required minLength={2} maxLength={120} defaultValue={post.title} />
        </label>
        <label>
          내용
          <textarea name="content" required minLength={10} maxLength={10000} rows={12} defaultValue={post.content} />
        </label>
        <button type="submit" className="btn">저장</button>
      </form>
    </section>
  );
}
