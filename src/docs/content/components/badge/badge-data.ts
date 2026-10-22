import type { BadgeColor, BadgeSize, BadgeVariant } from '../../../../components/badge';

export const colors = [
  { value: 'primary', label: '추천', description: '브랜드 강조', token: 'bg-brand-solid / bg-brand-weak' },
  { value: 'dark', label: '대기 중', description: '중립 상태', token: 'palette-ink / bg-neutral-weak' },
  { value: 'positive', label: '완료', description: '완료·긍정', token: 'bg-positive-weak / bg-positive-badge' },
  { value: 'warning', label: '확인 필요', description: '주의', token: 'fg-warning / bg-brand-weak' },
  { value: 'danger', label: '오류', description: '오류·실패', token: 'fg-critical / bg-critical-weak' },
  { value: 'informative', label: '안내', description: '안내 정보', token: 'fg-informative + palette-ink / bg-informative-weak' },
] satisfies { value: BadgeColor; label: string; description: string; token: string }[];
export const sizes: BadgeSize[] = ['xsmall', 'small', 'medium', 'large'];
export const variants: BadgeVariant[] = ['fill', 'weak'];
