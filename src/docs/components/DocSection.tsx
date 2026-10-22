import type { DocPage, DocSectionDefinition } from '../types';

type DocSectionProps = { section: DocSectionDefinition; page: DocPage };

export function DocSection({ section, page }: DocSectionProps) {
  const Content = section.Content;
  return (
    <section id={section.id} className={`doc-section ${section.id}-section`} aria-labelledby={`heading-${section.id}`}>
      <div className="section-heading">
        <h2 id={`heading-${section.id}`}>{section.title}</h2>
        {section.eyebrow && <span className="section-label">{section.eyebrow}</span>}
      </div>
      <Content page={page} />
    </section>
  );
}
