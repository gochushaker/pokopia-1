import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/time";

export const dynamic = "force-dynamic";

export default async function BoardPage() {
  const [posts, user] = await Promise.all([
    prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: {
        author: {
          select: {
            username: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    getCurrentUser(),
  ]);

  return (
    <section className="stack">
      <div className="row-between">
        <h1>자유 게시판</h1>
        {user ? <Link href="/board/new" className="btn">글쓰기</Link> : <Link href="/auth/login?next=/board/new" className="btn">로그인 후 글쓰기</Link>}
      </div>

      {posts.length === 0 ? <p className="card">아직 게시글이 없습니다. 첫 글을 작성해보세요.</p> : null}

      {posts.map((p) => (
        <article key={p.id} className="item">
          <h2>
            <Link href={`/board/${p.slug}`}>{p.title}</Link>
          </h2>
          <p>
            작성자: {p.author.username} · 조회수: {p.viewCount} · 좋아요: {p.likeCount} · 댓글: {p.commentCount}
          </p>
          <p className="muted">작성일: {formatDate(p.createdAt)}</p>
        </article>
      ))}
    </section>
  );
}
