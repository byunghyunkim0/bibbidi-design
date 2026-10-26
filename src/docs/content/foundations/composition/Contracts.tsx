export function Contracts() {
  return <div className="composition-doc">
    <ul className="composition-doc-steps">
      <li><strong>완성된 컴포넌트는 공개 API로 구체화해요.</strong><p><a href="#/button">Button</a>의 외형은 variant·size 등의 옵션을 사용해요. 사용처의 CSS는 바깥 배치와 슬롯 콘텐츠를 담당하고, 내부 클래스에 의존해 높이·패딩·상태 표현을 덮어쓰지 않아요. 옵션이 부족하면 공통 요구인지 먼저 검토해요.</p></li>
      <li><strong>Primitive의 외형은 사용처에서 정해요.</strong><p><a href="#/accordion">AccordionPrimitive</a>는 펼침 상태·키보드 탐색·접근성 연결을 공유해요. 사용처는 크기·배치·포커스 표시·상태별 외형을 토큰으로 구현해요. 제목 계층과 DOM 순서를 유지하고, 트리거 안에 다른 입력·버튼·링크를 중첩하지 않아요.</p></li>
      <li><strong>슬롯에는 화면의 콘텐츠를 넣어요.</strong><p><a href="#/list-row">ListRow</a>의 contents·left·right, <a href="#/panel">Panel</a>의 header·footer처럼 공개된 자리에 업무 정보를 배치해요. 슬롯 콘텐츠가 새 디자인 시스템 컴포넌트가 되어야 하는지는 별도로 판단해요.</p></li>
      <li><strong>제품과 디자인 시스템의 확장을 연결해요.</strong><p>제품에 추가한 공용 조합도 같은 기준으로 평가해요. 시스템에 반영할 때는 코드와 문서를 함께 갱신하고 실제 사용처에서 검증해요. 제품에만 있는 API를 디자인 시스템의 지원 API로 간주하지 않아요.</p></li>
    </ul>
  </div>;
}
