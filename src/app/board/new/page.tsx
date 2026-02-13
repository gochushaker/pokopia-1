import { createPostAction } from "@/app/board/actions";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

type NewBoardPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewBoardPage({ searchParams }: NewBoardPageProps) {
  await requireUser("/board/new");
  const params = await searchParams;

  return (
    <section className="stack">
      <h1>새 글 작성</h1>
      {params.error ? <p className="error">입력값을 확인해주세요.</p> : null}
      <form action={createPostAction} className="form-card">
        <label>
          제목
          <input name="title" required minLength={2} maxLength={120} placeholder="게시글 제목" />
        </label>
        <label>
          내용
          <textarea name="content" required minLength={10} maxLength={10000} rows={12} placeholder="내용을 입력하세요." />
        </label>
        <button type="submit" className="btn">등록</button>
      </form>
    </section>
  );
}
