# Bibbidi Design System

React + TypeScript + Vite 기반 디자인 시스템 문서 사이트입니다.

```sh
npm install
npm run dev
```

배포용 빌드: `npm run build` (결과: `dist/`)

- `src/docs/content/`: 파운데이션·컴포넌트별 문서. 각 폴더의 `document.ts`에서 제목, 검색어, 개요/API 섹션을 정의합니다.
- `src/docs/registry.ts`: 문서를 한 번 등록하면 메뉴, 검색, 이전/다음 링크에 함께 반영됩니다.
- `src/docs/layout/`: 공통 헤더, 사이드바, 오른쪽 목차와 페이지 배치.
- `src/docs/components/`: 문서 렌더러, 탭, 섹션, 공통 미리보기와 준비 중 화면.
- `src/docs/config.ts`: Figma 링크, 버전, 기본/홈 문서.
- `src/components/page-container/`, `src/components/workspace-layout/`: 페이지 너비·바깥 여백과 탐색·본문·보조 영역의 공통 배치.
- `src/docs/styles/`: 문서 사이트의 레이아웃, 본문, 준비 중 상태, 반응형 스타일.
- `src/styles/tokens.css`: 색상, 글꼴, 크기 토큰. **현재 값은 임시 값이며 Figma에서 검증한 값이 아닙니다.**

확장 방법과 파일 작성 규칙은 [문서 작성 가이드](docs/authoring.md)를 참고하세요. 실제 제품용 React 컴포넌트는 구현 시 `src/components/`에 추가합니다.

컴포넌트 구현과 미리보기·사용 예제·API는 각 문서에서 확인할 수 있습니다. 내용이 없는 문서는 빈 상태로 유지합니다. 별도 패키지 배포는 제공하지 않습니다.

공통 레이아웃은 `/#/page-container`, `/#/workspace-layout`에서 확인할 수 있습니다. `/workspace-preview.html`은 같은 컴포넌트로 만든 체크리스트·캘린더 예제를 실제 뷰포트에서 보여줍니다. `npm run test:layout`으로 배치 경계값·본문 최소 너비·CSS와 토큰의 중단점 일치를 검사합니다.

검색 단축키: `⌘K` / `Ctrl+K`. 모바일에서는 상단 메뉴 버튼으로 문서 목록을 열 수 있습니다.
