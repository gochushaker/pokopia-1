import Link from "next/link";
import { loginAction } from "@/app/auth/actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

const errorMessage: Record<string, string> = {
  invalid_input: "입력값을 확인해주세요.",
  invalid_credentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <section className="stack">
      <h1>로그인</h1>
      <p>계정에 로그인하고 게시글을 작성/수정하세요.</p>
      {params.error ? <p className="error">{errorMessage[params.error] ?? "로그인에 실패했습니다."}</p> : null}
      <form action={loginAction} className="form-card">
        <input type="hidden" name="next" value={params.next ?? "/board"} />
        <label>
          이메일
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
        <label>
          비밀번호
          <input name="password" type="password" required minLength={8} />
        </label>
        <button type="submit" className="btn">로그인</button>
      </form>
      <p>
        계정이 없나요? <Link href={`/auth/signup${params.next ? `?next=${encodeURIComponent(params.next)}` : ""}`}>회원가입</Link>
      </p>
    </section>
  );
}
