import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Appearance } from './Appearance';
import { Sizes } from './Sizes';
import { Layout } from './Layout';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './button-doc.css';

export default {
  slug: 'button',
  title: 'Button',
  category: 'components',
  keywords: ['버튼', '액션', 'button', '로딩', 'loading', 'disabled', 'fill', 'weak'],
  description: '사용자의 선택을 실행하는 버튼이에요. 행동의 중요도에 맞춰 크기와 스타일을 선택해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'button-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'button-appearance', title: '스타일과 색상', eyebrow: 'VARIANT & COLOR', Content: Appearance },
      { id: 'button-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'button-layout', title: '배치', eyebrow: 'DISPLAY', Content: Layout },
      { id: 'button-states', title: '로딩과 비활성화', eyebrow: 'STATE', Content: States },
      { id: 'button-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'button-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
