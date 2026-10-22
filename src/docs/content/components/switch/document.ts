import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { State } from './State';
import { TouchEffect } from './TouchEffect';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './switch-doc.css';

export default {
  slug: 'switch',
  title: 'Switch',
  category: 'components',
  keywords: ['스위치', '토글', '설정', '켜짐', '꺼짐', '알림', 'switch'],
  description: '설정이나 옵션의 켜짐과 꺼짐을 전환하는 컴포넌트예요. 변경한 설정은 즉시 반영해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'switch-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'switch-state', title: '상태와 비활성화', eyebrow: 'STATE', Content: State },
      { id: 'switch-touch-effect', title: '터치 효과', eyebrow: 'INTERACTION', Content: TouchEffect },
      { id: 'switch-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'switch-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
