import { tokenValue, typographyToken } from '../../../lib/token-values';

export const typographySource = 'https://www.figma.com/design/o3rye8XH7WR6S5sKWnxoDx/Bibbidi?node-id=296-43246';

export const typeStyles = [
  { name: 'T1', ...typographyToken('--typography-t1'), role: '화면 대표 제목', example: '우리의 결혼 준비' },
  { name: 'T2', ...typographyToken('--typography-t2'), role: '큰 제목', example: '오늘의 준비' },
  { name: 'T3', ...typographyToken('--typography-t3'), role: '일반 제목 · 핵심 숫자', example: '나만의 로드맵' },
  { name: 'T4', ...typographyToken('--typography-t4'), role: '카드 · 단계 제목', example: '예식장 알아보기' },
  { name: 'T5', ...typographyToken('--typography-t5'), role: '기본 본문', example: '하나씩 천천히 준비해요' },
  { name: 'T6', ...typographyToken('--typography-t6'), role: '보조 본문', example: '준비한 항목을 확인해요' },
  { name: 'T7', ...typographyToken('--typography-t7'), role: '비필수 메타 정보', example: '업데이트 10월 22일' },
] as const;

export const mediumStyles = [
  { name: 'T5 Medium', ...typographyToken('--typography-t5-medium'), role: '기존 bodyMedium 전환', example: '함께 준비할 일을 추가해요' },
  { name: 'T6 Medium', ...typographyToken('--typography-t6-medium'), role: '기존 label 전환', example: '할 일 추가' },
] as const;

export const brandStyle = typographyToken('--typography-brand');
export const uiWeights = ['regular', 'medium', 'bold'].map((name) => ({
  name: name[0].toUpperCase() + name.slice(1),
  value: tokenValue(`--font-weight-${name}`),
}));
export const uiLetterSpacing = tokenValue('--letter-spacing-ui');
export type TypeStyle = (typeof typeStyles)[number] | (typeof mediumStyles)[number];
export const allTypeStyles = [...typeStyles, ...mediumStyles];

function dimensions(style: { size: number; lineHeight: number }) {
  return `${style.size} / ${style.lineHeight}`;
}

export const migrations = [
  { previous: 'title', before: '30 / 42', next: 'T1', after: dimensions(typeStyles[0]) },
  { previous: 'section', before: '23 / 34', next: 'T2', after: dimensions(typeStyles[1]) },
  { previous: 'step', before: '17 / 26', next: 'T4', after: dimensions(typeStyles[3]) },
  { previous: 'number', before: '20 / 28', next: 'T3', after: dimensions(typeStyles[2]) },
  { previous: 'brand', before: '22 / 30', next: `${brandStyle.familyName} ${brandStyle.weight}`, after: dimensions(brandStyle) },
  { previous: 'body', before: '15 / 24', next: 'T5', after: dimensions(typeStyles[4]) },
  { previous: 'bodyMedium', before: '15 / 24', next: 'T5 Medium', after: dimensions(mediumStyles[0]) },
  { previous: 'label', before: '14 / 22', next: 'T6 Medium', after: dimensions(mediumStyles[1]) },
  { previous: 'small', before: '13 / 21', next: 'T6', after: dimensions(typeStyles[5]) },
  { previous: 'caption', before: '12 / 19', next: 'T7', after: dimensions(typeStyles[6]) },
] as const;
