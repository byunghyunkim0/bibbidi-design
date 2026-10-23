import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Height } from './Height';
import { Variants } from './Variants';
import { States } from './States';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './textarea-doc.css';

export default {
  slug: 'textarea', title: 'Textarea', category: 'components',
  keywords: ['여러 줄', '입력', '텍스트', '메모', '요청 사항', '후기', '높이', '자동 높이', 'text-area', 'TextArea'],
  description: '요청 사항이나 메모처럼 여러 줄의 내용을 입력하는 컴포넌트예요. 공간에 맞게 높이를 고정하거나 내용에 따라 늘릴 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'textarea-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'textarea-height', title: '고정 높이와 자동 높이', eyebrow: 'HEIGHT', Content: Height },
      { id: 'textarea-variants', title: '형태와 라벨', eyebrow: 'VARIANT & LABEL', Content: Variants },
      { id: 'textarea-states', title: '입력 상태', eyebrow: 'STATE', Content: States },
      { id: 'textarea-usage', title: '글자 수와 폼', eyebrow: 'USAGE', Content: Usage },
      { id: 'textarea-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'textarea-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
