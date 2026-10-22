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
// Runtime values and semantic aliases are declared in src/styles/tokens.css.
const palette = {
  gold: { name: 'Gold', hex: '#F8D778', description: '로고에서 시작한 브랜드 원색', cssVariable: '--color-palette-gold' },
  goldPressed: { name: 'Gold pressed', hex: '#EBC35A', description: '골드의 눌림 상태', cssVariable: '--color-palette-gold-pressed' },
  goldWeak: { name: 'Gold weak', hex: '#FFF6DC', description: '골드의 약한 배경', cssVariable: '--color-palette-gold-weak' },
  ink: { name: 'Ink', hex: '#36383D', description: '기본 글자 · 브랜드 위 글자', cssVariable: '--color-palette-ink' },
  white: { name: 'White', hex: '#FFFFFF', description: '카드 · 기본 표면', cssVariable: '--color-palette-white' },
  ivory: { name: 'Ivory', hex: '#F0F0E9', description: '중립적인 약한 배경', cssVariable: '--color-palette-ivory' },
  green: { name: 'Green', hex: '#C2D869', description: '긍정 · 완료 배경', cssVariable: '--color-palette-green' },
  orange: { name: 'Orange', hex: '#A0440E', description: '주의 문구 · 아이콘', cssVariable: '--color-palette-orange' },
  red: { name: 'Red', hex: '#C92A20', description: '오류 문구 · 아이콘', cssVariable: '--color-palette-red' },
  blue: { name: 'Blue', hex: '#217CF9', description: '안내 · 링크', cssVariable: '--color-palette-blue' },
} satisfies Record<string, ColorDefinition>;

export const basicColors: ColorDefinition[] = Object.values(palette);

function roleColor(name: string, source: ColorDefinition | string, description: string): ColorDefinition {
  return { name, hex: typeof source === 'string' ? source : source.hex, description, cssVariable: `--color-${name}` };
}

const brandSolid = roleColor('bg-brand-solid', palette.gold, '기본 브랜드 배경');
const brandPressed = roleColor('bg-brand-solid-pressed', palette.goldPressed, '버튼을 누른 상태');
const brandWeak = roleColor('bg-brand-weak', palette.goldWeak, '약한 브랜드 배경');
const onBrand = roleColor('fg-on-brand', palette.ink, '골드 배경 위 글자');
const neutral = roleColor('fg-neutral', palette.ink, '기본 글자 · 일반 액션 문구');
const warning = roleColor('fg-warning', palette.orange, '주의 문구 · 주의 아이콘');
const critical = roleColor('fg-critical', palette.red, '오류 문구 · 오류 아이콘');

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
      roleColor('bg-layer-basement', '#FCFAF4', '앱 배경'),
      roleColor('bg-layer-default', palette.white, '카드 · 기본 표면'),
      brandSolid,
      brandPressed,
      brandWeak,
      roleColor('bg-critical-weak', '#FDF0F0', '오류 메시지 배경'),
      roleColor('bg-informative-weak', '#EFF6FF', '안내 메시지 배경'),
      roleColor('bg-neutral-weak', palette.ivory, '중립적인 약한 배경'),
      roleColor('bg-positive-badge', '#EEF4D6', '완료 배지 배경'),
      roleColor('bg-positive-subtle', '#FBFCF7', '아주 약한 긍정 배경'),
      roleColor('bg-positive-weak', palette.green, '긍정 상태 배경'),
    ],
  },
  {
    title: '글자 색상', label: 'Foreground',
    colors: [
      neutral,
      roleColor('fg-neutral-muted', '#555D6D', '보조 설명'),
      roleColor('fg-placeholder', '#B0B3BA', '입력 힌트'),
      roleColor('fg-informative', palette.blue, '안내 · 링크 성격의 문구'),
      onBrand,
      warning,
      critical,
      roleColor('fg-positive', '#435016', '완료 · 긍정 문구'),
    ],
  },
  {
    title: '테두리 색상', label: 'Stroke',
    colors: [
      roleColor('stroke-neutral', '#D5D7DB', '기본 경계선'),
      roleColor('stroke-neutral-weak', '#DCDEE3', '약한 구분선'),
      roleColor('stroke-brand-solid', palette.gold, '브랜드 테두리'),
      roleColor('stroke-brand-weak', palette.goldWeak, '약한 브랜드 테두리'),
      roleColor('stroke-neutral-contrast', '#1A1C20', '강한 경계선'),
      roleColor('stroke-critical-solid', palette.red, '오류 테두리'),
      roleColor('stroke-focus-ring', '#5E98FE', '키보드 포커스 표시'),
    ],
  },
];

export const currentColorTokens = [
  ...basicColors,
  ...semanticColorGroups.flatMap((group) => group.colors),
];
