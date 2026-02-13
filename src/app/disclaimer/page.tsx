export default function DisclaimerPage() {
  return (
    <section className="stack">
      <h1>면책조항</h1>
      <article className="card">
        <h2>콘텐츠 정확성</h2>
        <p>
          공략 및 게시글은 작성 시점의 사용자 경험과 의견을 기반으로 하며, 모든 정보의 완전성 또는
          최신성을 보증하지 않습니다.
        </p>
      </article>

      <article className="card">
        <h2>외부 링크</h2>
        <p>
          사이트 내 외부 링크는 참고 목적이며, 링크된 외부 서비스의 내용과 정책에 대해 포코피아는
          책임을 지지 않습니다.
        </p>
      </article>

      <article className="card">
        <h2>광고 책임</h2>
        <p>
          광고는 광고주 또는 광고 플랫폼이 제공하며, 광고 클릭 후 발생하는 거래/피해에 대한 최종
          책임은 해당 당사자에게 있습니다.
        </p>
      </article>
    </section>
  );
}
