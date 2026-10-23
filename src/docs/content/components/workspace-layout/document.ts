import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { Responsive } from './Responsive';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './workspace-layout-doc.css';

export default {
  slug: 'workspace-layout', title: 'Workspace Layout', category: 'components',
  keywords: ['레이아웃', '워크스페이스', '체크리스트', '캘린더', '본문', '패널', '상세', '카테고리', '반응형', 'workspace'],
  description: '작업 본문과 선택적인 탐색·보조 영역을 사용 가능한 너비에 맞춰 배치해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'workspace-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'workspace-composition', title: '영역과 조합', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'workspace-responsive', title: '반응형 배치', eyebrow: 'RESPONSIVE', Content: Responsive },
      { id: 'workspace-guidelines', title: '상태·접근성·스크롤', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'workspace-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
