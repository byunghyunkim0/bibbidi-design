import { brandStyle, typographySource, uiWeights } from './typography-data';

export function FontFamilies() {
  return (
    <div className="typography-doc">
      <p className="typography-doc-intro">제목부터 본문, 버튼, 숫자, 설명까지 제품 UI는 Pretendard로 통일해요. Nunito는 영문 브랜드 워드마크에만 사용해요.</p>
      <div className="typography-doc-fonts">
        <article className="typography-doc-font-card">
          <span className="typography-doc-label">UI / 한글 · 영문 · 숫자</span>
          <h3>Pretendard</h3>
          <p className="typography-doc-alphabet">가나다 Aa 0123</p>
          <p>{uiWeights.map((weight) => `${weight.name} ${weight.value}`).join(' · ')}</p>
        </article>
        <article className="typography-doc-font-card typography-doc-brand-card">
          <span className="typography-doc-label">BRAND / 영문 워드마크</span>
          <h3>Nunito</h3>
          <p className="typography-doc-wordmark" lang="en">bibbidi</p>
          <p>Black {brandStyle.weight} · {brandStyle.size} / {brandStyle.lineHeight} px</p>
        </article>
      </div>
      <a className="typography-doc-source" href={typographySource} target="_blank" rel="noreferrer">Figma Typography 기준 보기 ↗</a>
    </div>
  );
}
