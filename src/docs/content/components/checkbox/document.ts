import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Variants } from './Variants';
import { State } from './State';
import { Radio } from './Radio';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './checkbox-doc.css';

export default {
  slug: 'checkbox',
  title: 'Checkbox',
  category: 'components',
  keywords: ['체크박스', '선택', '다중 선택', '동의', '체크', 'circle', 'line', 'checkbox'],
  description: '항목마다 선택 여부를 표시해요. 여러 옵션을 함께 고르거나 동의 여부를 입력할 때 사용해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'checkbox-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'checkbox-variants', title: '형태와 크기', eyebrow: 'VARIANTS', Content: Variants },
      { id: 'checkbox-state', title: '상태와 비활성화', eyebrow: 'STATE', Content: State },
      { id: 'checkbox-radio', title: '단일 선택', eyebrow: 'RADIO', Content: Radio },
      { id: 'checkbox-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'checkbox-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
