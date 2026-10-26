import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Composition } from './Composition';
import { Description } from './Description';
import { Assets } from './Assets';
import { Texts } from './Texts';
import { Appearance } from './Appearance';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './list-row-doc.css';

export default {
  slug: 'list-row', title: 'List Row', category: 'components',
  keywords: ['리스트', '리스트 로우', '목록', '행', '설정', 'list', 'row', 'listrow'],
  description: '아이콘, 주요 내용, 보조 정보를 한 행에 배치하는 컴포넌트예요. 설정 메뉴와 준비 일정, 항목별 상태를 일관된 목록으로 보여줘요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'list-row-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'list-row-composition', title: '영역 구성', eyebrow: 'COMPOSITION', Content: Composition },
      { id: 'list-row-description', title: '이름과 값', eyebrow: 'DESCRIPTION', Content: Description },
      { id: 'list-row-assets', title: '에셋의 형태와 크기', eyebrow: 'ASSETS', Content: Assets },
      { id: 'list-row-texts', title: '텍스트와 정보 위계', eyebrow: 'TEXTS', Content: Texts },
      { id: 'list-row-appearance', title: '여백과 구분선', eyebrow: 'APPEARANCE', Content: Appearance },
      { id: 'list-row-states', title: '동작과 상태', eyebrow: 'STATE', Content: States },
      { id: 'list-row-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'list-row-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
