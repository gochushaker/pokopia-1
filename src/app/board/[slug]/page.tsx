import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePostAction } from "@/app/board/actions";
import { canManagePost, getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/time";

export const dynamic = "force-dynamic";

type BoardDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BoardDetailPage({ params }: BoardDetailPageProps) {
  const { slug } = await params;
  const [post, currentUser] = await Promise.all([
    prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            username: true,
          },
        },
      },
    }),
    getCurrentUser(),
  ]);

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  await prisma.post.update({
    where: { id: post.id },
    data: { viewCount: { increment: 1 } },
  });

  const editable = currentUser ? canManagePost(currentUser, post.authorId) : false;

  return (
    <section className="stack">
      <article className="card">
        <h1>{post.title}</h1>
        <p>
          작성자: {post.author.username} · 조회수: {post.viewCount + 1} · 좋아요: {post.likeCount} · 댓글: {post.commentCount}
        </p>
        <p className="muted">작성일: {formatDate(post.createdAt)} · 수정일: {formatDate(post.updatedAt)}</p>
        <hr className="sep" />
        <p className="content-text">{post.content}</p>
      </article>

      <div className="row-gap">
        <Link href="/board" className="btn btn-sub">목록</Link>
        {editable ? (
          <>
            <Link href={`/board/${post.slug}/edit`} className="btn">수정</Link>
            <form action={deletePostAction}>
              <input type="hidden" name="postId" value={post.id} />
              <button type="submit" className="btn btn-danger">삭제</button>
            </form>
          </>
        ) : null}
      </div>
    </section>
  );
}
