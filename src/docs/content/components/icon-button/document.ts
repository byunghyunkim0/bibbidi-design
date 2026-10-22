import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Appearance } from './Appearance';
import { Sizes } from './Sizes';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './icon-button-doc.css';

export default {
  slug: 'icon-button', title: 'Icon Button', category: 'components',
  keywords: ['아이콘 버튼', '아이콘버튼', 'icon', 'button', 'clear', 'fill', 'border', '검색', '닫기'],
  description: '아이콘으로 간결하게 동작을 전달해요. 검색, 닫기, 즐겨찾기처럼 익숙한 기능에 사용해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'icon-button-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'icon-button-appearance', title: '스타일과 색상', eyebrow: 'VARIANT & COLOR', Content: Appearance },
      { id: 'icon-button-sizes', title: '아이콘과 클릭 영역', eyebrow: 'SIZE', Content: Sizes },
      { id: 'icon-button-states', title: '선택과 비활성화', eyebrow: 'STATE', Content: States },
      { id: 'icon-button-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'icon-button-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
