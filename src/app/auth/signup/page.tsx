import Link from "next/link";
import { signupAction } from "@/app/auth/actions";

type SignupPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

const errorMessage: Record<string, string> = {
  invalid_input: "입력값을 확인해주세요.",
  already_exists: "이미 사용 중인 이메일 또는 사용자명입니다.",
};

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;

  return (
    <section className="stack">
      <h1>회원가입</h1>
      <p>회원가입 후 게시판 실시간 토론에 참여하세요.</p>
      {params.error ? <p className="error">{errorMessage[params.error] ?? "회원가입에 실패했습니다."}</p> : null}
      <form action={signupAction} className="form-card">
        <input type="hidden" name="next" value={params.next ?? "/board"} />
        <label>
          이메일
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
        <label>
          사용자명
          <input name="username" type="text" required minLength={3} maxLength={20} placeholder="meta_fan" />
        </label>
        <label>
          비밀번호
          <input name="password" type="password" required minLength={8} />
        </label>
        <button type="submit" className="btn">회원가입</button>
      </form>
      <p>
        이미 계정이 있나요? <Link href={`/auth/login${params.next ? `?next=${encodeURIComponent(params.next)}` : ""}`}>로그인</Link>
      </p>
    </section>
  );
}
