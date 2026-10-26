import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Sizes } from './Sizes';
import { Appearance } from './Appearance';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './loader-doc.css';

export default {
  slug: 'loader',
  title: 'Loader',
  category: 'components',
  keywords: ['로더', '로딩', '스피너', '불러오기', '대기', 'loading', 'spinner'],
  description: '완료 비율을 알 수 없는 작업이 진행 중임을 알려줘요. 데이터를 불러오거나 요청을 처리하는 동안 사용해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'loader-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'loader-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'loader-appearance', title: '타입', eyebrow: 'TYPE', Content: Appearance },
      { id: 'loader-usage', title: '레이블과 사용법', eyebrow: 'USAGE', Content: Usage },
      { id: 'loader-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'loader-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
