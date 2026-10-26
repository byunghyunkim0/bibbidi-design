import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Behavior } from './Behavior';
import { Api } from './Api';
import './bottom-sheet-doc.css';

export default {
  slug: 'bottom-sheet', title: 'Bottom Sheet', category: 'components',
  keywords: ['바텀 시트', '바텀시트', '하단', '모달', 'bottom', 'sheet', '선택'],
  description: '현재 화면 위에 하단 패널을 열어 추가 정보를 보여주거나 선택과 실행을 도와요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'bottom-sheet-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'bottom-sheet-usage', title: '사용법', eyebrow: 'USAGE', Content: Usage },
      { id: 'bottom-sheet-behavior', title: '드래그와 키보드', eyebrow: 'BEHAVIOR', Content: Behavior },
      { id: 'bottom-sheet-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'bottom-sheet-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
