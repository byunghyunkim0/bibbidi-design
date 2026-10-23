import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Content } from './Content';
import { Placement } from './Placement';
import { Timing } from './Timing';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './toast-doc.css';

export default {
  slug: 'toast', title: 'Toast', category: 'components',
  keywords: ['토스트', '알림', '피드백', '스낵바', '자동 닫기', '되돌리기', 'toast'],
  description: '현재 작업을 유지하면서 짧은 결과와 상태를 알려요. 화면 상단이나 하단에 잠시 나타나고, 필요한 경우 보조 액션을 제공해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'toast-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'toast-content', title: '메시지 · 아이콘 · 액션', eyebrow: 'CONTENT', Content: Content },
      { id: 'toast-placement', title: '위치와 하단 여백', eyebrow: 'PLACEMENT', Content: Placement },
      { id: 'toast-timing', title: '표시 시간과 닫기', eyebrow: 'TIMING', Content: Timing },
      { id: 'toast-usage', title: '상태 관리와 되돌리기', eyebrow: 'USAGE', Content: Usage },
      { id: 'toast-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'toast-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
