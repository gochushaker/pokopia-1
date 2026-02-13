export default function AboutPage() {
  return (
    <section className="stack">
      <h1>포코피아 소개</h1>
      <article className="card">
        <h2>사이트 목적</h2>
        <p>
          포코피아는 메타몽/포코피아 관련 공략, 빌드 연구, 커뮤니티 토론을 한곳에서 제공하는 팬 커뮤니티입니다.
          사용자가 직접 지식과 경험을 공유할 수 있도록 게시판과 공략 공간을 운영합니다.
        </p>
      </article>

      <article className="card">
        <h2>운영 원칙</h2>
        <p>
          저작권 침해, 불법 정보, 혐오 표현, 스팸성 홍보는 정책에 따라 제한됩니다. 반복 위반 계정은
          사전 고지 없이 활동 제한 또는 삭제될 수 있습니다.
        </p>
      </article>

      <article className="card">
        <h2>업데이트 방향</h2>
        <p>
          출시 이후에는 공략 큐레이션, 태그 검색, 신고/모더레이션 체계를 단계적으로 확장할 계획입니다.
        </p>
      </article>
    </section>
  );
}
