import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { Placement } from './Placement';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './menu-doc.css';

export default {
  slug: 'menu', title: 'Menu', category: 'components',
  keywords: ['메뉴', '드롭다운', '더보기', '작업', '체크 메뉴', '팝오버', 'menu'],
  description: '버튼에 연결된 목록에서 작업을 실행하거나 설정을 바꾸는 컴포넌트예요. 일반 항목과 체크 항목을 조합해 사용할 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'menu-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'menu-composition', title: '항목과 구성', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'menu-placement', title: '펼침 위치', eyebrow: 'PLACEMENT', Content: Placement },
      { id: 'menu-states', title: '상태와 열림 제어', eyebrow: 'STATE', Content: States },
      { id: 'menu-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'menu-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
