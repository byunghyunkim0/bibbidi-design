import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { Figure } from './Figure';
import { Actions } from './Actions';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './result-doc.css';

export default {
  slug: 'result', title: 'Result', category: 'components',
  keywords: ['결과', '완료', '성공', '오류', '에러', '빈 상태', '재시도', 'result', 'empty'],
  description: '작업의 결과나 현재 화면의 상태를 알려줘요. 제목과 설명, 시각 요소, 다음 행동을 조합해 완료·오류·빈 상태를 안내해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'result-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'result-composition', title: '구성과 메시지', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'result-figure', title: '시각 요소', eyebrow: 'FIGURE', Content: Figure },
      { id: 'result-actions', title: '다음 행동', eyebrow: 'ACTION', Content: Actions },
      { id: 'result-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'result-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
