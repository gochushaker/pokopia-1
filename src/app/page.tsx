import Link from "next/link";
import AdSlot from "@/components/ad-slot";
import { posts, guides } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="stack">
      <section className="hero">
        <h1>메타몽 팬들을 위한 포코피아 허브</h1>
        <p>공략, 게시판, 정보 공유를 한 곳에서. 출시 전부터 핵심 정보를 쌓아갑니다.</p>
        <div className="cta">
          <Link href="/guides" className="btn">공략 보러가기</Link>
          <Link href="/board" className="btn btn-sub">게시판 참여</Link>
        </div>
      </section>

      <section className="card">
        <h2>포코피아 운영 원칙</h2>
        <p>포코피아는 사용자에게 실질적으로 도움이 되는 공략과 커뮤니티 정보를 우선 제공합니다.</p>
        <p>정책 문서와 운영 연락처를 공개하고, 신고 접수 시 검토 후 조치 결과를 반영합니다.</p>
      </section>

      <section className="card">
        <h2>주간 인기 공략</h2>
        <div className="grid">
          {guides.map((g) => (
            <article key={g.id} className="item">
              <h3>{g.title}</h3>
              <p>난이도: {g.difficulty} · 조회수: {g.views}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>실시간 게시판</h2>
        <div className="grid">
          {posts.map((p) => (
            <article key={p.id} className="item">
              <h3>{p.title}</h3>
              <p>작성자: {p.author} · 조회수: {p.views} · 좋아요: {p.likes}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>스폰서 영역</h2>
        <AdSlot />
      </section>
    </div>
  );
}
