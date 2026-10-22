import { basicColors, colorSources } from './color-data';
import { ColorSwatches } from './ColorSwatches';

export function BasicColors() {
  return (
    <div className="colors-doc">
      <p className="colors-doc-intro">골드를 중심으로 화면을 구성하는 기본 팔레트예요. 브랜드에는 Gold, 눌림 상태에는 Gold pressed, 약한 배경에는 Gold weak를 사용해요. 중립색과 상태 색상은 각 역할에 맞게 조합해요.</p>
      <ColorSwatches colors={basicColors} label="기본 팔레트" />
      <a className="colors-doc-source" href={colorSources.brand} target="_blank" rel="noreferrer">Figma 브랜드 기준안 보기 ↗</a>
    </div>
  );
}
