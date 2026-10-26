# 문서와 컴포넌트 작성 규칙

## 파일을 두는 기준

문서 본문은 주제별로, 공통 화면은 역할별로 나눕니다. 실제 제품에서 사용할 React 컴포넌트는 문서 사이트와 독립적으로 둡니다.

```text
src/
├── App.tsx                         # 페이지 선택과 레이아웃 연결
├── components/                     # 실제 컴포넌트 구현이 생기면 생성
│   └── button/
│       ├── Button.tsx
│       ├── Button.css
│       └── index.ts                # 외부에 공개할 컴포넌트와 타입만 export
├── docs/
│   ├── config.ts                   # Figma 링크, 버전, 기본/홈 문서
│   ├── types.ts                    # 문서, 탭, 섹션 타입
│   ├── registry.ts                 # 문서 등록, 메뉴 순서, 검색
│   ├── sections.ts                 # 내용이 없는 문서의 기본 섹션, 목차 생성
│   ├── hooks/useDocPage.ts         # 해시 URL, 문서 선택, 이전/다음 문서
│   ├── lib/token-values.ts        # CSS 토큰에서 문서 표시 값 조회
│   ├── layout/                     # 헤더, 사이드바, 오른쪽 목차, 공통 레이아웃
│   ├── components/                 # 문서 렌더링과 문서용 공통 UI
│   │   ├── DocumentPage.tsx
│   │   ├── DocSection.tsx
│   │   ├── Preview.tsx
│   │   └── PendingContent.tsx
│   ├── content/
│   │   ├── foundations/
│   │   │   ├── colors/document.ts
│   │   │   └── typography/          # 글꼴과 간격·여백 가이드
│   │   │       ├── document.ts
│   │   │       └── Spacing.tsx
│   │   └── components/
│   │       └── button/
│   │           ├── document.ts     # 이 문서의 제목, 검색어, 섹션 등록
│   │           ├── Preview.tsx     # 내용 작성 시 필요한 파일만 생성
│   │           ├── Usage.tsx
│   │           ├── Guidelines.tsx
│   │           ├── Api.tsx
│   │           └── examples/       # 예제가 복잡해질 때 생성
│   └── styles/
│       ├── docs.css               # 문서 스타일 진입점
│       ├── layout.css             # 헤더, 메뉴, 목차, 레이아웃
│       ├── document.css           # 문서 제목, 섹션, 탭, 하단 이동
│       ├── placeholders.css       # 준비 중 화면, 미리보기 프레임
│       └── responsive.css         # 문서 사이트의 반응형 규칙
└── styles/
    ├── tokens.css                 # 공통 색상, 글꼴, 크기 토큰
    └── global.css                 # 전역 기본 스타일
```

트리의 `src/components/`, 개별 섹션 파일, `examples/`는 향후 작성 위치를 보여줍니다. 현재 빈 파일을 미리 만들지는 않습니다.

## 파일 이름과 분리 시점

- 폴더, URL slug, 섹션 ID는 `icon-button`처럼 kebab-case로 씁니다.
- React 컴포넌트 파일은 `Usage.tsx`처럼 PascalCase, 데이터와 훅은 `document.ts`, `useDocPage.ts`처럼 이름을 붙입니다.
- 모든 문서 폴더는 `document.ts`를 진입점으로 사용합니다. 이 파일에는 문서 정보와 섹션 연결만 둡니다.
- 본문은 필요한 섹션 단위로 `.tsx` 파일에 작성합니다. 작은 문서에 빈 `Preview.tsx`, `Api.tsx` 등을 미리 만들 필요는 없습니다.
- 예제에 자체 상태나 긴 코드가 필요하면 그 문서의 `examples/`로 분리합니다. 여러 문서에서 실제로 재사용할 때 공통 위치로 옮깁니다.
- 문서 레이아웃에 `page.slug === 'button'` 같은 문서별 분기를 추가하지 않습니다. 주제별 내용은 해당 문서 폴더에서 등록합니다.

## 기존 문서에 내용 넣기

예를 들어 Button 사용법을 채우려면 `src/docs/content/components/button/Usage.tsx`를 만듭니다.

```tsx
export function Usage() {
  return <p>이곳에 Button의 사용법과 예제를 작성합니다.</p>;
}
```

그다음 같은 폴더의 `document.ts`에서 섹션을 연결합니다.

```ts
import type { DocPage } from '../../../types';
import { PendingGuidelines, PendingPreview } from '../../../components/PendingContent';
import { Usage } from './Usage';

export default {
  slug: 'button',
  title: 'Button',
  category: 'components',
  keywords: ['버튼'],
  description: '사용자의 동작을 실행하는 버튼입니다.',
  sections: {
    overview: [
      { id: 'preview', title: '미리보기', eyebrow: 'PREVIEW', Content: PendingPreview },
      { id: 'usage', title: '사용법', eyebrow: 'USAGE', Content: Usage },
      { id: 'guidelines', title: '디자인 가이드', eyebrow: 'GUIDELINES', Content: PendingGuidelines },
    ],
  },
} satisfies DocPage;
```

섹션의 제목과 바깥 `<section>`은 공통 렌더러가 만듭니다. `Usage.tsx` 안에서 같은 제목을 다시 출력할 필요는 없습니다. 섹션 본문은 선택적으로 `DocContentProps`의 `page`를 받아 현재 문서의 제목 등을 사용할 수 있습니다.

- `sections.overview` 또는 `sections.api`를 생략하면 해당 탭은 안내 문구 없는 공통 빈 화면을 표시합니다.
- 섹션 배열을 직접 지정하면 해당 탭의 **전체 목록**을 대체합니다. 일부만 작성했다면 위 예시처럼 나머지는 공통 준비 중 컴포넌트를 연결할 수 있습니다.
- 빈 배열 `[]`은 해당 탭의 섹션을 의도적으로 비웁니다. 탭 자체는 유지됩니다.
- API 내용을 작성할 때는 `Api.tsx`를 만들고 `sections.api`에 `{ id: 'api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }`를 등록합니다. 속성이 많으면 `PropsTable.tsx` 등으로 더 나눕니다.
- 문서 전체의 작성이 끝나면 `status: 'ready'`로 바꿉니다. 작성 예정 배지가 사라집니다. 이 값이 본문을 자동으로 채우지는 않으므로 필요한 탭의 내용을 먼저 작성합니다.
- 공통 설명, 내용을 채울 예정이라는 문장, 슬로건은 자동으로 표시하지 않습니다. `description`에는 해당 문서의 실제 설명이 생겼을 때만 내용을 넣습니다.

## 새 섹션과 새 문서 추가하기

새 섹션은 본문 컴포넌트를 만든 뒤 해당 탭의 섹션 배열에 추가합니다. 배열 순서대로 본문과 오른쪽 목차에 반영됩니다. 목차 클릭 시 해당 탭으로 전환하고 섹션으로 이동합니다. 목차에만 짧은 이름을 쓰고 싶으면 `tocTitle`을 지정합니다.

섹션 ID는 같은 문서의 **개요/API 전체에서 유일**해야 합니다. 페이지 제목에서 사용하는 `overview`, 공통 레이아웃의 `main-content`, `document-panel`, `tab-overview`, `tab-api`는 사용하지 않습니다. ID는 링크와 스크롤에 쓰이므로 제목을 수정해도 가능하면 유지합니다.

새 문서는 다음 순서로 추가합니다.

1. `src/docs/content/components/avatar/document.ts`처럼 문서 폴더와 정의를 만듭니다.
2. `DocPage`를 만족하도록 `slug`, `title`, `category`, `keywords`를 지정합니다. slug는 전체 문서에서 유일해야 합니다.
3. `src/docs/registry.ts`에서 import하고 `documents` 배열의 원하는 위치에 한 번 등록합니다.
4. 필요한 본문 섹션을 연결합니다. 내용은 나중에 채워도 됩니다.

카테고리는 `foundations`와 `components`입니다. 메뉴, 검색, 이전/다음 문서는 레지스트리에서 파생되므로 각각 수정하지 않습니다. 기본 문서를 삭제할 때는 `src/docs/config.ts`의 `defaultSlug`와 `homeSlug`도 확인합니다.

## 실제 UI 컴포넌트와 스타일

새 컴포넌트나 공개 API를 추가하기 전에 [Composition의 추상화·조합 기준](../src/docs/content/foundations/composition/document.ts)을 확인합니다. 함께 바뀌어야 하는 토큰·외형·기본 동작은 공용으로 관리하고, 업무 데이터·정책·화면별 배치는 사용처에 둡니다. 독립적인 사용처에서 같은 규격과 변경 요구가 확인되면 공용화를 검토합니다. 키보드·포커스·접근성 같은 기본 동작은 첫 사용부터 공유할 수 있습니다. 완성된 컴포넌트는 공개 API로 구체화하고, Primitive는 사용처에서 토큰과 화면 전용 스타일로 조합합니다.

실제 Button은 `src/components/button/Button.tsx`에 구현하고, 문서의 예제에서 import해 사용합니다. 제품용 컴포넌트가 `src/docs/`를 import하는 방향은 허용하지 않습니다. 반대로 문서는 제품용 컴포넌트를 사용할 수 있습니다.

문서 미리보기 프레임은 `src/docs/components/Preview.tsx`를 재사용합니다. 프레임의 `children`에 실제 컴포넌트나 예제를 넣고, `title`, `caption`, `status`로 표기를 조절합니다. 프레임 자체는 버튼 등의 컴포넌트 구현을 포함하지 않습니다.

색상·글꼴·크기 등 공통 값은 `src/styles/tokens.css`에서 관리합니다. 문서 예제와 실제 컴포넌트는 같은 CSS 변수를 사용합니다. 문서 표에 표시하는 현재 값은 `src/docs/lib/token-values.ts`를 통해 이 파일에서 읽고, 문서 데이터에 숫자나 HEX 값을 다시 작성하지 않습니다. 이전 규격을 비교하는 전환표의 과거 값은 문서 데이터에 둡니다.

토큰 값 조회는 현재 사용하는 단순 CSS 변수 참조, 6자리 HEX, rem/px 글꼴 크기, 단위 없는 행간 및 `calc(숫자 / 숫자)`를 지원합니다. 타이포그래피 단축 토큰은 굵기·크기·행간·글꼴 변수를 순서대로 참조합니다. 새 표현식을 도입하면 조회 함수도 함께 확장하며, 지원하지 않는 표현식은 오류로 확인합니다. 문서의 px 환산은 루트 글자 크기 16px 기준입니다.

문서 사이트 스타일은 `src/docs/styles/`, 실제 컴포넌트 스타일은 해당 컴포넌트 폴더에 둡니다. 주제 전용 스타일이 필요하면 문서 폴더에 두고 `.button-doc-*`처럼 범위를 명시하거나 CSS Modules를 사용합니다. 문서의 `h1`, `h2` 스타일을 전역으로 확장하지 않습니다.

## 확인

내용이나 구조 변경 후 `npm run build`로 타입 검사와 빌드를 확인합니다. URL 이동, 메뉴 검색, 개요/API 전환, 새 섹션의 목차 이동 등 영향을 받는 동작을 로컬 미리보기에서 확인합니다.

토큰이나 표시 값 조회를 변경하면 `npm run test:tokens`를 실행합니다. 원본 파일을 수정하지 않는 CSS 입력으로 크기·행간·굵기·글꼴·자간·색상을 바꿔 문서 값과 별칭이 함께 갱신되는지 확인합니다.
