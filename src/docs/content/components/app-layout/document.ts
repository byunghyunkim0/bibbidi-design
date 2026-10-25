import type { DocPage } from '../../../types';
import { LayoutPreview } from './LayoutPreview';
import { Usage } from './Usage';
import { Api } from './Api';
import './app-layout-doc.css';

export default {
  slug: 'app-layout', title: 'App Layout', category: 'components',
  keywords: ['앱', '서비스', '레이아웃', '배경', '화면', '높이', 'app', 'background'],
  description: '서비스 화면 전체의 배경과 기본 글자색, 최소 화면 높이를 제공해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'app-layout-preview', title: '미리보기', eyebrow: 'PREVIEW', Content: LayoutPreview },
      { id: 'app-layout-usage', title: '사용과 조합', eyebrow: 'USAGE', Content: Usage },
    ],
    api: [{ id: 'app-layout-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
