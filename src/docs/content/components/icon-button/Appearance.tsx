import { Search, Heart, Settings, X } from 'lucide-react';
import { IconButton } from '../../../../components/icon-button';

export function Appearance() {
  return <div className="icon-button-doc">
    <p className="icon-button-doc-intro">clear는 배경 없이, fill은 배경을 채워, border는 테두리로 영역을 구분해요. clear·border는 누르면 배경이 나타나고 fill은 누르는 동안 배경이 사라져요.</p>
    <div className="icon-button-doc-cards">{(['clear', 'fill', 'border'] as const).map((variant) => <article key={variant}><h3>{variant}</h3><div className="icon-button-doc-row"><IconButton icon={<Search />} aria-label={`${variant} 검색`} variant={variant} /><IconButton icon={<Settings />} aria-label={`${variant} 설정`} variant={variant} /><IconButton icon={<X />} aria-label={`${variant} 닫기`} variant={variant} /></div></article>)}</div>
    <p className="icon-button-doc-intro icon-button-doc-spaced">color와 bgColor에 공통 색상 토큰을 전달해요. SVG 아이콘은 currentColor를 사용하면 버튼 색상을 따라가요.</p>
    <div className="icon-button-doc-row"><IconButton icon={<Heart />} aria-label="골드 즐겨찾기" variant="fill" bgColor="var(--color-bg-brand-solid)" color="var(--color-fg-on-brand)" /><IconButton icon={<Heart />} aria-label="위험 색상 즐겨찾기" variant="fill" bgColor="var(--color-bg-critical-weak)" color="var(--color-fg-critical)" /><IconButton icon={<Search />} aria-label="정보 색상 검색" variant="border" color="var(--color-fg-informative)" bgColor="var(--color-bg-informative-weak)" /></div>
    <pre className="icon-button-doc-code"><code>{`<IconButton
  icon={<Heart />}
  aria-label="즐겨찾기 추가"
  variant="fill"
  color="var(--color-fg-on-brand)"
  bgColor="var(--color-bg-brand-solid)"
/>`}</code></pre>
  </div>;
}
