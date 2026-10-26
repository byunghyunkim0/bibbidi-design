import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Selection } from './Selection';
import { ControlledSelection } from './ControlledSelection';
import { States } from './States';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './select-doc.css';

export default {
  slug: 'select', title: 'Select', category: 'components',
  keywords: ['선택', '셀렉트', '드롭다운', '단일 선택', '다중 선택', '폼', 'select'],
  description: '접힌 목록을 펼쳐 하나 또는 여러 값을 선택하는 컴포넌트예요. 라벨과 설명을 함께 제공하고, 고른 값을 폼으로 전달해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'select-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'select-selection', title: '선택 방식과 구성', eyebrow: 'SELECTION', Content: Selection },
      { id: 'select-controlled', title: '정보 행과 저장 상태', eyebrow: 'CONTROLLED', Content: ControlledSelection },
      { id: 'select-states', title: '상태와 크기', eyebrow: 'STATE & SIZE', Content: States },
      { id: 'select-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'select-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;
