import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Spacing } from './Spacing';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './list-header-doc.css';

export default {
  slug: 'list-header', title: 'List Header', category: 'components',
  keywords: ['리스트 헤더', '섹션 헤더', '목록 제목', '정렬', '여백', 'list header', 'listheader'],
  description: '목록과 상세 정보의 섹션 제목, 설명, 우측 보조 콘텐츠를 함께 배치해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'list-header-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'list-header-spacing', title: '부모 여백과 행 정렬', eyebrow: 'SPACING', Content: Spacing },
      { id: 'list-header-guidelines', title: '역할과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'list-header-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
