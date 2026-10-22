import { mediumStyles, typeStyles } from './typography-data';

function StyleRows({ styles }: { styles: ReadonlyArray<{ name: string; token: string; size: number; lineHeight: number; weight: number; role: string; example: string }> }) {
  return (
    <ul className="typography-doc-scale">
      {styles.map((style) => (
        <li key={style.token}>
          <div className="typography-doc-style-name"><h3>{style.name}</h3><p>{style.role}</p></div>
          <div className="typography-doc-style-spec"><span>{style.size} / {style.lineHeight} px</span><span>굵기 {style.weight}</span></div>
          <p className="typography-doc-sample" style={{ font: `var(${style.token})` }}>{style.example}</p>
        </li>
      ))}
    </ul>
  );
}

export function TypeScale() {
  return (
    <div className="typography-doc">
      <p className="typography-doc-intro">T1–T7은 큰 제목부터 메타 정보까지 구분하는 기본 스케일이에요. 아래 예시는 실제 크기로 표시하며, 수치는 글자 크기 / 행간 순서예요. 자간은 0%, 크기는 100% 배율을 기준으로 해요.</p>
      <StyleRows styles={typeStyles} />
      <div className="typography-doc-subsection">
        <h3>Medium 변형</h3>
        <p className="typography-doc-intro">기존 bodyMedium과 label은 크기와 행간을 새 스케일에 맞추고, 굵기는 Medium 500을 사용해요.</p>
        <StyleRows styles={mediumStyles} />
      </div>
    </div>
  );
}
