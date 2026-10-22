import { brandColors, colorSources } from './color-data';
import { ColorSwatches } from './ColorSwatches';

export function BrandColors() {
  return (
    <div className="colors-doc">
      <p className="colors-doc-intro">로고에서 시작한 따뜻한 골드를 버튼, 선택 상태, 브랜드 포인트에 사용해요. 브랜드 배경 위의 글자는 진한 중립색으로 표현해요.</p>
      <ColorSwatches colors={brandColors} label="브랜드 색상" />
      <div className="colors-doc-note">
        <strong>Logo Gold 기준</strong>
        <p>골드를 흰 배경 위의 작은 글자색으로 사용하거나, 골드 배경에 흰 글자를 조합하지 않아요. 일반 액션 문구와 상태 메시지는 글자·아이콘으로도 역할을 구분해요.</p>
        <a href={colorSources.brand} target="_blank" rel="noreferrer">Figma 브랜드 기준안 보기 ↗</a>
      </div>
    </div>
  );
}
