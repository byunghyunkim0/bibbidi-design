import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Appearance } from './Appearance';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './list-footer-doc.css';

export default {
  slug: 'list-footer', title: 'List Footer', category: 'components',
  keywords: ['리스트 푸터', '목록', '더 보기', '더보기', '펼치기', '접기', 'list footer', 'listfooter'],
  description: '목록 아래에서 추가 항목을 불러오거나 접힌 내용을 펼치는 보조 동작이에요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'list-footer-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'list-footer-appearance', title: '구분선과 여백', eyebrow: 'APPEARANCE', Content: Appearance },
      { id: 'list-footer-states', title: '로딩과 비활성', eyebrow: 'STATE', Content: States },
      { id: 'list-footer-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'list-footer-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
