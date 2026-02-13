export default function PrivacyPage() {
  return (
    <section className="stack">
      <h1>개인정보처리방침</h1>
      <article className="card">
        <h2>수집 항목</h2>
        <p>회원가입 시 이메일, 사용자명, 암호화된 비밀번호를 수집합니다.</p>
      </article>

      <article className="card">
        <h2>이용 목적</h2>
        <p>회원 식별, 게시판 운영, 부정 이용 방지, 문의 대응을 위해 정보를 사용합니다.</p>
      </article>

      <article className="card">
        <h2>보관 및 파기</h2>
        <p>
          법령상 보관 의무가 없는 정보는 회원 탈퇴 또는 목적 달성 시 지체 없이 파기합니다. 단,
          분쟁 대응을 위해 필요한 최소 로그는 관련 법령 범위 내에서 보관할 수 있습니다.
        </p>
      </article>

      <article className="card">
        <h2>제3자 제공</h2>
        <p>
          원칙적으로 이용자 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거한
          요청이 있을 경우 예외가 적용될 수 있습니다.
        </p>
      </article>
    </section>
  );
}
