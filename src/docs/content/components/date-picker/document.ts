import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Selection } from './Selection';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './date-picker-doc.css';

export default {
  slug: 'date-picker',
  title: 'Date Picker',
  category: 'components',
  keywords: ['데이트 피커', '날짜', '달력', '캘린더', '기간', 'date', 'picker', 'calendar'],
  description: '달력에서 하루, 기간 또는 여러 날짜를 선택해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'date-picker-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'date-picker-selection', title: '선택 방식', eyebrow: 'SELECTION', Content: Selection },
      { id: 'date-picker-states', title: '날짜 상태', eyebrow: 'STATES', Content: States },
      { id: 'date-picker-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'date-picker-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
