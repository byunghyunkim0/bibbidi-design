export function Responsibilities() {
  return <div className="composition-doc">
    <p>다른 화면에서도 같은 이유로 함께 바뀌어야 하는지를 먼저 물어요. 버튼의 포커스 표현은 제품 전체에서 일관되게 바뀌어야 해요. 체크리스트 진행률의 위치는 해당 화면의 정보 구조에 맞춰 바뀔 수 있어요.</p>
    <div className="composition-doc-table-wrap" role="region" aria-label="책임별 구현 위치" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">계층</th><th scope="col">담당하는 규칙</th><th scope="col">구현 위치</th></tr></thead>
        <tbody>
          <tr><th scope="row">파운데이션</th><td>제품 전반의 색상·타이포그래피·크기와 의미</td><td>공통 토큰</td></tr>
          <tr><th scope="row">디자인 시스템</th><td>컴포넌트 외형, 상태 표현, 키보드·포커스·접근성 동작</td><td><code>src/components/</code></td></tr>
          <tr><th scope="row">제품 공용 조합</th><td>여러 기능에서 반복되는 서비스 흐름과 조합</td><td>제품 저장소의 공용 컴포넌트</td></tr>
          <tr><th scope="row">화면·기능</th><td>업무 데이터, 권한, 완료의 의미, 문구와 화면별 배치</td><td>해당 기능의 컴포넌트와 스타일</td></tr>
        </tbody>
      </table>
    </div>
    <p>화면 전용 컴포넌트는 필요한 구체화를 담당해요. 공용 코드의 양보다 함께 바뀌어야 할 규칙이 한곳에 모여 있는지를 확인해요. 제품 공용 조합도 서비스 정책에 의존하면 제품 저장소에서 관리할 수 있어요.</p>
  </div>;
}
