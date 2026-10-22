import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Selection } from './Selection';
import { States } from './States';
import { Layout } from './Layout';
import { Content } from './Content';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './select-box-doc.css';

export default {
  slug: 'select-box', title: 'Select Box', category: 'components',
  keywords: ['셀렉트 박스', '선택 박스', '카드', '단일 선택', '다중 선택', '라디오', '체크박스', 'select box'],
  description: '테두리로 구분한 옵션 중 하나 또는 여러 개를 선택하는 컴포넌트예요. 설명과 아이콘을 함께 보여주며 선택지를 비교할 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'select-box-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'select-box-selection', title: '선택 방식', eyebrow: 'SELECTION', Content: Selection },
      { id: 'select-box-states', title: '상태와 비활성화', eyebrow: 'STATE', Content: States },
      { id: 'select-box-layout', title: '배치', eyebrow: 'LAYOUT', Content: Layout },
      { id: 'select-box-content', title: '콘텐츠 구성', eyebrow: 'CONTENT', Content },
      { id: 'select-box-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'select-box-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
