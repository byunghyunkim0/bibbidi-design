import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { State } from './State';
import { Sizes } from './Sizes';
import { Layout } from './Layout';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './segmented-control-doc.css';

export default {
  slug: 'segmented-control',
  title: 'Segmented Control',
  category: 'components',
  keywords: ['세그먼트', '세그먼티드', '단일 선택', '라디오', 'segmented', 'control', '옵션', '필터'],
  description: '여러 옵션 중 하나를 선택하는 컨트롤이에요. 선택한 항목은 밝은 배경으로 구분해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'segmented-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'segmented-state', title: '선택 상태 관리', eyebrow: 'STATE', Content: State },
      { id: 'segmented-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'segmented-layout', title: '배치와 스크롤', eyebrow: 'LAYOUT', Content: Layout },
      { id: 'segmented-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'segmented-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
