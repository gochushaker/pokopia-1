import { guides } from "@/lib/mock-data";

export default function GuidesPage() {
  return (
    <section className="stack">
      <h1>공략 모음</h1>
      {guides.map((g) => (
        <article key={g.id} className="item">
          <h2>{g.title}</h2>
          <p>난이도: {g.difficulty} · 조회수: {g.views}</p>
        </article>
      ))}
    </section>
  );
}
