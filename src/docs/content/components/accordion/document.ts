import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { CustomComposition } from './CustomComposition';
import { Appearance } from './Appearance';
import { Expansion } from './Expansion';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './accordion-doc.css';

export default {
  slug: 'accordion', title: 'Accordion', category: 'components',
  keywords: ['아코디언', '접기', '펼치기', 'FAQ', '자주 묻는 질문', 'accordion'],
  description: '관련 정보를 제목별로 묶고, 필요한 내용을 접고 펼쳐 확인하는 컴포넌트예요. FAQ나 준비 항목의 상세 안내에 사용해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'accordion-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'accordion-composition', title: '항목과 구성', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'accordion-custom-composition', title: '화면별 조합', eyebrow: 'COMPOSITION', Content: CustomComposition },
      { id: 'accordion-appearance', title: '배치와 크기', eyebrow: 'APPEARANCE', Content: Appearance },
      { id: 'accordion-expansion', title: '펼침 방식', eyebrow: 'EXPANSION', Content: Expansion },
      { id: 'accordion-states', title: '상태', eyebrow: 'STATE', Content: States },
      { id: 'accordion-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'accordion-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
