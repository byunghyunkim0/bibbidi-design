import { colorToken } from '../../../lib/token-values';

export type ColorDefinition = {
  name: string;
  hex: string;
  description: string;
  cssVariable: string;
};

export const colorSources = {
  brand: 'https://www.figma.com/design/o3rye8XH7WR6S5sKWnxoDx/?node-id=296-43187',
};

// Logo Gold replaces the old Coral/Yellow/Cream brand palette. Neutral,
// informative and positive colors retain their existing values.
// Values and semantic aliases are read from src/styles/tokens.css.
const palette = {
  gold: { name: 'Gold', description: '로고에서 시작한 브랜드 원색', cssVariable: '--color-palette-gold' },
  goldPressed: { name: 'Gold pressed', description: '골드의 눌림 상태', cssVariable: '--color-palette-gold-pressed' },
  goldWeak: { name: 'Gold weak', description: '골드의 약한 배경', cssVariable: '--color-palette-gold-weak' },
  ink: { name: 'Ink', description: '기본 글자 · 브랜드 위 글자', cssVariable: '--color-palette-ink' },
  white: { name: 'White', description: '카드 · 기본 표면', cssVariable: '--color-palette-white' },
  ivory: { name: 'Ivory', description: '중립적인 약한 배경', cssVariable: '--color-palette-ivory' },
  green: { name: 'Green', description: '긍정 · 완료 배경', cssVariable: '--color-palette-green' },
  orange: { name: 'Orange', description: '주의 문구 · 아이콘', cssVariable: '--color-palette-orange' },
  red: { name: 'Red', description: '오류 문구 · 아이콘', cssVariable: '--color-palette-red' },
  blue: { name: 'Blue', description: '안내 · 링크', cssVariable: '--color-palette-blue' },
} satisfies Record<string, Omit<ColorDefinition, 'hex'>>;

export const basicColors: ColorDefinition[] = Object.values(palette).map((color) => ({
  ...color, hex: colorToken(color.cssVariable),
}));

function roleColor(name: string, description: string): ColorDefinition {
  const cssVariable = `--color-${name}`;
  return { name, hex: colorToken(cssVariable), description, cssVariable };
}

const brandSolid = roleColor('bg-brand-solid', '기본 브랜드 배경');
const brandPressed = roleColor('bg-brand-solid-pressed', '버튼을 누른 상태');
const brandWeak = roleColor('bg-brand-weak', '약한 브랜드 배경');
const onBrand = roleColor('fg-on-brand', '골드 배경 위 글자');
const neutral = roleColor('fg-neutral', '기본 글자 · 일반 액션 문구');
const warning = roleColor('fg-warning', '주의 문구 · 주의 아이콘');
const critical = roleColor('fg-critical', '오류 문구 · 오류 아이콘');

export const brandColors: ColorDefinition[] = [
  { ...brandSolid, name: 'Brand solid' },
  { ...brandPressed, name: 'Brand pressed' },
  { ...brandWeak, name: 'Brand weak' },
  { ...onBrand, name: 'Neutral ink' },
];

export const statusColors: ColorDefinition[] = [
  { ...neutral, name: '일반 액션' },
  { ...warning, name: '주의' },
  { ...critical, name: '오류' },
];

export const semanticColorGroups = [
  {
    title: '배경 색상', label: 'Background',
    colors: [
      roleColor('bg-layer-basement', '앱 배경'),
      roleColor('bg-layer-default', '카드 · 기본 표면'),
      brandSolid,
      brandPressed,
      brandWeak,
      roleColor('bg-critical-weak', '오류 메시지 배경'),
      roleColor('bg-informative-weak', '안내 메시지 배경'),
      roleColor('bg-neutral-weak', '중립적인 약한 배경'),
      roleColor('bg-positive-badge', '완료 배지 배경'),
      roleColor('bg-positive-subtle', '아주 약한 긍정 배경'),
      roleColor('bg-positive-weak', '긍정 상태 배경'),
    ],
  },
  {
    title: '글자 색상', label: 'Foreground',
    colors: [
      neutral,
      roleColor('fg-neutral-muted', '보조 설명'),
      roleColor('fg-placeholder', '입력 힌트'),
      roleColor('fg-informative', '안내 · 링크 성격의 문구'),
      onBrand,
      warning,
      critical,
      roleColor('fg-positive', '완료 · 긍정 문구'),
    ],
  },
  {
    title: '테두리 색상', label: 'Stroke',
    colors: [
      roleColor('stroke-neutral', '기본 경계선'),
      roleColor('stroke-neutral-weak', '약한 구분선'),
      roleColor('stroke-brand-solid', '브랜드 테두리'),
      roleColor('stroke-brand-weak', '약한 브랜드 테두리'),
      roleColor('stroke-neutral-contrast', '강한 경계선'),
      roleColor('stroke-selected', '선택된 항목의 테두리'),
      roleColor('stroke-critical-solid', '오류 테두리'),
      roleColor('stroke-focus-ring', '키보드 포커스 표시'),
    ],
  },
];

export const currentColorTokens = [
  ...basicColors,
  ...semanticColorGroups.flatMap((group) => group.colors),
];
