import { ArrowUpRight, Menu, X } from 'lucide-react';
import { docsConfig } from '../config';
import { FigmaMark } from '../components/FigmaMark';

type HeaderProps = {
  slug: string;
  mobileOpen: boolean;
  onToggleMenu: () => void;
};

export function Header({ slug, mobileOpen, onToggleMenu }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-brand">
        <button
          className="icon-button mobile-menu"
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileOpen}
          aria-controls="sidebar"
          onClick={onToggleMenu}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a href={`#/${docsConfig.homeSlug}`} className="wordmark" aria-label="Bibbidi 홈">
          bibbidi<span className="brand-dot">.</span>
        </a>
        <span className="brand-divider" />
        <span className="brand-subtitle">Design System</span>
      </div>
      <nav className="header-nav" aria-label="상단 메뉴">
        <a href={`#/${slug}`} className="header-link current" aria-current="page">문서</a>
        <a href={docsConfig.figmaUrl} className="header-link figma-link" target="_blank" rel="noreferrer">
          <FigmaMark />Figma <ArrowUpRight size={14} />
        </a>
        <span className="version">v{docsConfig.version}<span className="version-dot" /></span>
      </nav>
    </header>
  );
}
