import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Sizes } from './Sizes';
import { Layout } from './Layout';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './tab-doc.css';

export default {
  slug: 'tabs',
  title: 'Tabs',
  category: 'components',
  keywords: ['탭', 'tab', 'tabs', '카테고리', '스크롤', 'fluid', 'redBean'],
  description: '같은 화면의 콘텐츠를 나눠 전환하는 탭이에요. 선택된 항목은 골드 밑줄로 표시해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'tabs-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'tabs-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'tabs-layout', title: '배치와 간격', eyebrow: 'LAYOUT', Content: Layout },
      { id: 'tabs-states', title: '업데이트와 비활성화', eyebrow: 'STATE', Content: States },
      { id: 'tabs-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'tabs-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
