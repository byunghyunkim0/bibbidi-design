import { brandStyle, typeStyles } from './typography-data';

export function Guidelines() {
  return (
    <div className="typography-doc">
      <ul className="typography-doc-guidelines">
        <li><strong>한글과 영문에 같은 UI 글꼴을 사용해요.</strong><p>제목·본문·버튼·숫자·설명은 Pretendard를 사용하고, 브랜드 워드마크에만 Nunito {brandStyle.weight}을 사용해요.</p></li>
        <li><strong>중요한 설명은 T6 이상의 크기로 표시해요.</strong><p>{typeStyles[6].size}px인 T7은 날짜·상태 등 비필수 메타 정보에만 사용해요. 기본 본문은 T5, 보조 본문은 T6를 사용해요.</p></li>
        <li><strong>글자 확대에 맞춰 레이아웃도 유연하게 조정해요.</strong><p>크기와 행간은 토큰으로 적용해요. 사용자가 글자를 확대해도 읽을 수 있도록 줄바꿈을 허용하고 영역의 높이를 조정해요.</p></li>
      </ul>
    </div>
  );
}
