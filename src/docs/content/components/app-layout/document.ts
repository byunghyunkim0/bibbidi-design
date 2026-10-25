import type { DocPage } from '../../../types';
import { LayoutPreview } from './LayoutPreview';
import { Usage } from './Usage';
import { HeaderBehavior } from './HeaderBehavior';
import { Api } from './Api';
import './app-layout-doc.css';

export default {
  slug: 'app-layout', title: 'App Layout', category: 'components',
  keywords: ['앱', '서비스', '레이아웃', '배경', '화면', '높이', '헤더', '고정', '스크롤', '그라디언트', 'app', 'background', 'sticky'],
  description: '서비스 화면의 배경·최소 높이와 헤더·본문의 스크롤 관계를 제공해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'app-layout-preview', title: '미리보기', eyebrow: 'PREVIEW', Content: LayoutPreview },
      { id: 'app-layout-usage', title: '사용과 조합', eyebrow: 'USAGE', Content: Usage },
      { id: 'app-layout-header', title: '헤더와 스크롤 규격', eyebrow: 'HEADER & SCROLL', Content: HeaderBehavior },
    ],
    api: [{ id: 'app-layout-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
