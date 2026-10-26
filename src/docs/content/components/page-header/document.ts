import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './page-header-doc.css';

export default {
  slug: 'page-header', title: 'Page Header', category: 'components',
  keywords: ['페이지 헤더', '제목', '설명', '액션', 'page header', 'header'],
  description: '본문의 시작에서 페이지 제목과 설명, 주요 행동을 함께 배치해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'page-header-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'page-header-guidelines', title: '조합과 반응형 배치', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'page-header-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
