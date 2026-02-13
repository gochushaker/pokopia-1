export default function TermsPage() {
  return (
    <section className="stack">
      <h1>이용약관</h1>
      <article className="card">
        <h2>회원 책임</h2>
        <p>
          회원은 본인이 게시한 콘텐츠에 대한 책임을 집니다. 타인의 권리를 침해하거나 관련 법령을
          위반하는 콘텐츠를 게시해서는 안 됩니다.
        </p>
      </article>

      <article className="card">
        <h2>금지 행위</h2>
        <p>자동화 스팸, 불법 홍보, 악성코드 유포, 계정 도용, 서비스 운영 방해 행위를 금지합니다.</p>
      </article>

      <article className="card">
        <h2>제재 정책</h2>
        <p>
          운영자는 정책 위반 게시물을 수정/숨김/삭제할 수 있으며, 위반 정도에 따라 경고, 이용 제한,
          영구 차단 조치를 취할 수 있습니다.
        </p>
      </article>
    </section>
  );
}
