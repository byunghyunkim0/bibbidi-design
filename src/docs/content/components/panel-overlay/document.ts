import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import '../panel/panel-doc.css';

export default {
  slug: 'panel-overlay', title: 'Panel Overlay', category: 'components',
  keywords: ['패널', '오버레이', '모달', '전체 화면', '배경막', '드로어', 'panel overlay', 'drawer'],
  description: '패널을 화면 위에 표시하는 모달 레이어예요. 우측 패널과 전체 화면을 지원하며 초점·배경 차단·스크롤 잠금을 관리해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'panel-overlay-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'panel-overlay-usage', title: '표시 방식과 닫기', eyebrow: 'COMPOSITION', Content: Usage },
      { id: 'panel-overlay-guidelines', title: '초점과 중첩 레이어', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'panel-overlay-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
