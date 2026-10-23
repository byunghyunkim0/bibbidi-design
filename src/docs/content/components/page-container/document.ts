import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Usage } from './Usage';
import { Api } from './Api';
import './page-container-doc.css';

export default {
  slug: 'page-container', title: 'Page Container', category: 'components',
  keywords: ['페이지', '컨테이너', '너비', '여백', 'layout', 'content', 'focus', 'auth'],
  description: '화면의 목적에 맞는 최대 너비와 반응형 바깥 여백을 제공해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'container-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'container-usage', title: '사용과 조합', eyebrow: 'USAGE', Content: Usage },
    ],
    api: [{ id: 'container-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
