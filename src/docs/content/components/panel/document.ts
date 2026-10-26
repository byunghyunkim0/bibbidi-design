import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './panel-doc.css';

export default {
  slug: 'panel', title: 'Panel', category: 'components',
  keywords: ['패널', '상세', '작성', '폼', '보조 영역', 'panel'],
  description: '상세와 작성 화면의 헤더·본문·하단 액션을 구성해요. 본문을 스크롤해도 헤더와 액션은 자리를 유지해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'panel-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'panel-usage', title: '영역과 조합', eyebrow: 'COMPOSITION', Content: Usage },
      { id: 'panel-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'panel-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
