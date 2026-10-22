import { uiLetterSpacing } from './typography-data';

export function Spacing() {
  return (
    <div className="typography-doc">
      <p className="typography-doc-intro">글자 사이부터 텍스트를 담는 영역까지 간격을 함께 살펴봐요. 제목과 본문, 아이콘과 글자, 문단 사이의 여백으로 정보의 관계를 표현해요.</p>
      <ul className="typography-doc-guidelines">
        <li><strong>자간과 행간</strong><p>자간은 글자 사이, 행간은 텍스트 줄 사이의 간격이에요. 제품 UI의 자간은 {uiLetterSpacing}을 사용하고, 행간은 위의 T1–T7 스케일을 따라요.</p></li>
        <li><strong>안쪽 여백 · Padding</strong><p>버튼·카드 등 텍스트를 담는 영역의 테두리와 내용 사이에 두는 여백이에요. 글자를 확대하거나 여러 줄로 표시해도 내용이 잘리지 않도록 영역의 높이가 늘어날 수 있게 해요.</p></li>
        <li><strong>요소 사이 간격 · Gap</strong><p>아이콘과 글자, 제목과 본문처럼 함께 배치하는 요소 사이의 간격이에요. 서로 관련된 정보는 묶어 읽을 수 있도록 배치해요.</p></li>
        <li><strong>바깥 여백 · Margin</strong><p>문단·섹션·컴포넌트 바깥에 두는 여백이에요. 서로 다른 정보 묶음 사이를 구분하고, 글이 이어지는 순서를 읽기 쉽게 정리해요.</p></li>
      </ul>
    </div>
  );
}
