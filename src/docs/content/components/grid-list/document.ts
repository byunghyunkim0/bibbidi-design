import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Columns } from './Columns';
import { Interaction } from './Interaction';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './grid-list-doc.css';

export default {
  slug: 'grid-list',
  title: 'Grid List',
  category: 'components',
  keywords: ['그리드', '리스트', '메뉴', '카테고리', '목록', 'grid', 'list', 'gridlist'],
  description: '이미지와 텍스트로 구성된 메뉴를 1·2·3열로 배치하고, 터치 피드백으로 실행을 알려주는 컴포넌트예요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'grid-list-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'grid-list-columns', title: '열 개수', eyebrow: 'COLUMNS', Content: Columns },
      { id: 'grid-list-interaction', title: '동작과 비활성화', eyebrow: 'INTERACTION', Content: Interaction },
      { id: 'grid-list-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'grid-list-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
