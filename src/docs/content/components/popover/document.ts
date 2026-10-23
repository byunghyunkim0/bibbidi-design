import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { Appearance } from './Appearance';
import { Placement } from './Placement';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './popover-doc.css';

export default {
  slug: 'popover', title: 'Popover', category: 'components',
  keywords: ['팝오버', '도움말', '설정', '패널', '오버레이', 'popover'],
  description: '트리거 가까이에 보충 설명이나 간단한 설정을 펼치는 컴포넌트예요. 현재 화면의 맥락을 유지하면서 필요한 정보를 확인하고 조작할 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'popover-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'popover-composition', title: '구성과 콘텐츠', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'popover-appearance', title: '크기와 스타일', eyebrow: 'APPEARANCE', Content: Appearance },
      { id: 'popover-placement', title: '펼침 위치', eyebrow: 'PLACEMENT', Content: Placement },
      { id: 'popover-states', title: '상태와 열림 제어', eyebrow: 'STATE', Content: States },
      { id: 'popover-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'popover-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
