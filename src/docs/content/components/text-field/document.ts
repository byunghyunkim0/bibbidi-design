import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Variants } from './Variants';
import { States } from './States';
import { Composition } from './Composition';
import { Actions } from './Actions';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import { ProductSupport } from './ProductSupport';
import './text-field-doc.css';

export default {
  slug: 'text-field', title: 'Text Field', category: 'components',
  keywords: ['텍스트', '입력', '필드', '인풋', '폼', '비밀번호', '지우기', 'text-field', 'TextField', 'input'],
  description: '한 줄의 텍스트를 입력받는 컴포넌트예요. 라벨과 도움말로 입력을 안내하고, 오류와 입력 상태를 전달해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'text-field-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'text-field-variants', title: '형태', eyebrow: 'VARIANT', Content: Variants },
      { id: 'text-field-states', title: '입력 상태', eyebrow: 'STATE', Content: States },
      { id: 'text-field-composition', title: '라벨과 영역 구성', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'text-field-actions', title: '지우기 · 비밀번호 · 선택', eyebrow: 'ACTION', Content: Actions },
      { id: 'text-field-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [
      { id: 'text-field-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api },
      { id: 'text-field-product-support', title: '제품 지원 범위', eyebrow: 'PRODUCT SUPPORT', Content: ProductSupport },
    ],
  },
} satisfies DocPage;
