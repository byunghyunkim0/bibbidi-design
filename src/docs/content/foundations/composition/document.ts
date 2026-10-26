import type { DocPage } from '../../../types';
import { Responsibilities } from './Responsibilities';
import { Decisions } from './Decisions';
import { Contracts } from './Contracts';
import { Examples } from './Examples';
import './composition.css';

export default {
  slug: 'composition', title: 'Composition', category: 'foundations',
  keywords: ['추상화', '설계', '공용', '공통', '재사용', '조합', '책임', '경계', '컴포넌트', '구체화', 'primitive', 'composition'],
  description: '함께 바뀌어야 하는 규칙을 디자인 시스템에 모으고, 업무 정보와 화면 배치는 사용처에서 조합해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'composition-responsibilities', title: '책임의 경계', eyebrow: 'RESPONSIBILITIES', Content: Responsibilities },
      { id: 'composition-decisions', title: '공용화 판단', eyebrow: 'DECISIONS', Content: Decisions },
      { id: 'composition-contracts', title: '사용처의 구체화', eyebrow: 'CONTRACTS', Content: Contracts },
      { id: 'composition-examples', title: '체크리스트 적용 사례', eyebrow: 'EXAMPLES', Content: Examples },
    ],
    api: [],
  },
} satisfies DocPage;
