import { useState } from 'react';
import { Preview } from '../../../components/Preview';
import { layoutAt, layoutNumber, layoutTypes } from './layout-data';
import type { LayoutType } from './layout-data';

export function Playground() {
  const [type, setType] = useState<LayoutType>('workspace');
  const [width, setWidth] = useState(1440);
  const [detail, setDetail] = useState(true);
  const [grid, setGrid] = useState(true);
  const config = layoutAt(width);
  const selected = layoutTypes.find((item) => item.id === type)!;
  const containerWidth = Math.min(width - config.margin * 2, layoutNumber(selected.token));
  const category = type === 'workspace' && width >= layoutNumber('--layout-breakpoint-xl');
  const sidebarWidth = category ? layoutNumber('--layout-width-category') : 0;
  const canDock = type === 'workspace' && detail && width >= layoutNumber('--layout-breakpoint-lg')
    && containerWidth - sidebarWidth - layoutNumber('--layout-width-detail') - config.gutter * (category ? 2 : 1) >= layoutNumber('--layout-width-main-min');
  const dockWidth = canDock ? layoutNumber('--layout-width-detail') : 0;
  const mainWidth = containerWidth - sidebarWidth - dockWidth - config.gutter * ((category ? 1 : 0) + (canDock ? 1 : 0));
  // This is a scaled structural illustration, not a rendered product page.
  const scale = 720 / width;
  const x = (width - containerWidth) / 2 * scale;
  const total = containerWidth * scale;
  const side = sidebarWidth * scale;
  const gap = config.gutter * scale;
  const main = mainWidth * scale;
  const mainX = x + (category ? side + gap : 0);
  const description = type !== 'workspace' ? `${selected.label} · 중앙 정렬`
    : canDock ? category ? '카테고리 + 목록 + 상세 패널' : '목록 + 상세 패널'
      : detail ? '목록 우선 · 상세는 별도 레이어' : '목록 우선';
  return <div className="layout-doc">
    <p className="layout-doc-intro">화면 폭을 바꿔 여백과 영역의 배치 변화를 확인해보세요. 아래는 선택한 뷰포트를 축소한 구조도예요. 실제 서비스 UI의 크기를 그대로 표시한 화면은 아니에요.</p>
    <Preview title="Layout" caption="화면 목적과 사용 가능한 너비에 맞춰 구조를 바꿔요">
      <div className="layout-doc-playground">
        <svg className="layout-doc-diagram" viewBox="0 0 720 330" role="img" aria-label={`${width}px ${config.label}, ${description}`}>
          <rect x="1" y="1" width="718" height="328" rx="12" className="layout-doc-svg-viewport" />
          <path d="M1 44H719" className="layout-doc-svg-line" />
          <text x="20" y="28" className="layout-doc-svg-brand">bibbidi.</text><text x="700" y="28" textAnchor="end">{config.device === 'mobile' ? 'Top Navigation' : 'Header · 주요 메뉴'}</text>
          {grid && Array.from({ length: config.columns }, (_, i) => {
            const columnWidth = (containerWidth - config.gutter * (config.columns - 1)) / config.columns;
            return <rect key={i} x={x + i * (columnWidth + config.gutter) * scale} y="60" width={columnWidth * scale} height="238" rx="2" className="layout-doc-svg-grid" />;
          })}
          {category && <g><rect x={x} y="72" width={side} height="206" rx="6" className="layout-doc-svg-secondary" /><text x={x + side / 2} y="100" textAnchor="middle">카테고리</text>{[0, 1, 2].map((i) => <rect key={i} x={x + 8} y={120 + i * 32} width={Math.max(0, side - 16)} height="18" rx="4" className={i === 0 ? 'layout-doc-svg-active' : 'layout-doc-svg-skeleton'} />)}</g>}
          <rect x={mainX} y="72" width={main} height="206" rx="6" className="layout-doc-svg-main" />
          <text x={mainX + main / 2} y="100" textAnchor="middle">{type === 'focus' ? '입력과 완료' : type === 'content' ? '서비스 소개' : '할 일 목록'}</text>
          {[0, 1, 2].map((i) => <rect key={i} x={mainX + 10} y={120 + i * 43} width={Math.max(0, main - 20)} height="28" rx="5" className={i === 0 ? 'layout-doc-svg-active' : 'layout-doc-svg-skeleton'} />)}
          {canDock && <g><rect x={mainX + main + gap} y="72" width={dockWidth * scale} height="206" rx="6" className="layout-doc-svg-secondary" /><text x={mainX + main + gap + dockWidth * scale / 2} y="100" textAnchor="middle">상세 패널</text><rect x={mainX + main + gap + 10} y="120" width={Math.max(0, dockWidth * scale - 20)} height="94" rx="5" className="layout-doc-svg-skeleton" /></g>}
          {config.device === 'mobile' && type === 'workspace' && <g><rect x="200" y="288" width="320" height="28" rx="9" className="layout-doc-svg-secondary" /><text x="360" y="307" textAnchor="middle">로드맵 · 체크리스트 · 캘린더</text></g>}
          {!(config.device === 'mobile' && type === 'workspace') && <text x="360" y="312" textAnchor="middle">{containerWidth}px container · {config.columns} columns</text>}
          <title>{description}</title>
        </svg>
        <p className="layout-doc-preview-caption" role="status">{config.label} · {description}</p>
      </div>
    </Preview>
    <div className="layout-doc-controls">
      <label>화면 유형<select aria-label="화면 유형" value={type} onChange={(event) => setType(event.target.value as LayoutType)}>{layoutTypes.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.label}</option>)}</select></label>
      <label className="layout-doc-width">뷰포트 <output>{width}px</output><input aria-label="뷰포트 너비" type="range" min="320" max="1600" step="1" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label>
      <label className="layout-doc-check"><input type="checkbox" checked={grid} onChange={(event) => setGrid(event.target.checked)} />그리드 표시</label>
      {type === 'workspace' && <label className="layout-doc-check"><input type="checkbox" checked={detail} onChange={(event) => setDetail(event.target.checked)} />상세 열기</label>}
    </div>
    <dl className="layout-doc-metrics"><div><dt>컨테이너</dt><dd>{containerWidth}px</dd></div><div><dt>최소 좌우 여백</dt><dd>{config.margin}px</dd></div><div><dt>컬럼 / 간격</dt><dd>{config.columns} / {config.gutter}px</dd></div></dl>
    <p className="layout-doc-note">최대 너비에 도달하면 남은 공간은 양옆 여백으로 늘어나요. 그리드는 정렬을 맞추기 위한 설계 기준이며, 모바일에서 카드 4개를 한 줄에 배치한다는 뜻은 아니에요.</p>
  </div>;
}
