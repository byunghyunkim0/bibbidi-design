export const typographySource = 'https://www.figma.com/design/o3rye8XH7WR6S5sKWnxoDx/Bibbidi?node-id=296-43246';

export const typeStyles = [
  { name: 'T1', token: '--typography-t1', size: 30, lineHeight: 40, weight: 700, role: '화면 대표 제목', example: '우리의 결혼 준비' },
  { name: 'T2', token: '--typography-t2', size: 26, lineHeight: 35, weight: 700, role: '큰 제목', example: '오늘의 준비' },
  { name: 'T3', token: '--typography-t3', size: 22, lineHeight: 31, weight: 700, role: '일반 제목 · 핵심 숫자', example: '나만의 로드맵' },
  { name: 'T4', token: '--typography-t4', size: 20, lineHeight: 29, weight: 700, role: '카드 · 단계 제목', example: '예식장 알아보기' },
  { name: 'T5', token: '--typography-t5', size: 17, lineHeight: 25.5, weight: 400, role: '기본 본문', example: '하나씩 천천히 준비해요' },
  { name: 'T6', token: '--typography-t6', size: 15, lineHeight: 22.5, weight: 400, role: '보조 본문', example: '준비한 항목을 확인해요' },
  { name: 'T7', token: '--typography-t7', size: 13, lineHeight: 19.5, weight: 400, role: '비필수 메타 정보', example: '업데이트 10월 22일' },
] as const;

export const mediumStyles = [
  { name: 'T5 Medium', token: '--typography-t5-medium', size: 17, lineHeight: 25.5, weight: 500, role: '기존 bodyMedium 전환', example: '함께 준비할 일을 추가해요' },
  { name: 'T6 Medium', token: '--typography-t6-medium', size: 15, lineHeight: 22.5, weight: 500, role: '기존 label 전환', example: '할 일 추가' },
] as const;

export const allTypeStyles = [...typeStyles, ...mediumStyles];

export const migrations = [
  { previous: 'title', before: '30 / 42', next: 'T1', after: '30 / 40' },
  { previous: 'section', before: '23 / 34', next: 'T2', after: '26 / 35' },
  { previous: 'step', before: '17 / 26', next: 'T4', after: '20 / 29' },
  { previous: 'number', before: '20 / 28', next: 'T3', after: '22 / 31' },
  { previous: 'brand', before: '22 / 30', next: 'Nunito 900', after: '22 / 30' },
  { previous: 'body', before: '15 / 24', next: 'T5', after: '17 / 25.5' },
  { previous: 'bodyMedium', before: '15 / 24', next: 'T5 Medium', after: '17 / 25.5' },
  { previous: 'label', before: '14 / 22', next: 'T6 Medium', after: '15 / 22.5' },
  { previous: 'small', before: '13 / 21', next: 'T6', after: '15 / 22.5' },
  { previous: 'caption', before: '12 / 19', next: 'T7', after: '13 / 19.5' },
] as const;
