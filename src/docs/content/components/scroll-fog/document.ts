import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Placement } from './Placement';
import { Sizes } from './Sizes';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './scroll-fog-doc.css';

export default {
  slug: 'scroll-fog',
  title: 'Scroll Fog',
  category: 'components',
  keywords: ['스크롤', '포그', '페이드', '그라디언트', '마스크', 'scroll', 'fog', 'fade'],
  description: '스크롤 영역의 가장자리를 부드럽게 가려, 이어지는 콘텐츠가 있음을 알려줘요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'scroll-fog-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'scroll-fog-placement', title: '방향', eyebrow: 'PLACEMENT', Content: Placement },
      { id: 'scroll-fog-sizes', title: '깊이와 여백', eyebrow: 'SIZE & PADDING', Content: Sizes },
      { id: 'scroll-fog-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'scroll-fog-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
