import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Variants } from './Variants';
import { Actions } from './Actions';
import { Layout } from './Layout';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './top-navigation-doc.css';

export default {
  slug: 'top-navigation', title: 'Top Navigation', category: 'components',
  keywords: ['탑 내비게이션', '탑 네비게이션', '상단', '헤더', '뒤로가기', '닫기', '앱바', 'top navigation', 'header', 'app bar'],
  description: '화면 상단에서 현재 위치와 주요 동작을 안내하는 컴포넌트예요. 홈의 브랜드부터 상세의 뒤로가기, 작성 화면의 닫기·저장까지 구성할 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'top-navigation-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'top-navigation-variants', title: '화면 유형과 이동', eyebrow: 'VARIANT', Content: Variants },
      { id: 'top-navigation-actions', title: '액션 구성', eyebrow: 'ACTIONS', Content: Actions },
      { id: 'top-navigation-layout', title: '제목과 스크롤', eyebrow: 'LAYOUT', Content: Layout },
      { id: 'top-navigation-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'top-navigation-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
