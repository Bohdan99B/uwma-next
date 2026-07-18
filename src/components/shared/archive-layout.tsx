import type { ReactNode } from 'react';

import { PageHero } from '@/components/shared/page-hero';
import type { SiteImage } from '@/data/media';

type ArchiveLayoutProps = {
  title: string;
  children: ReactNode;
  filters?: string[];
  image?: SiteImage;
};

export function ArchiveLayout({ title, children, filters = [], image }: ArchiveLayoutProps) {
  return (
    <>
      <PageHero title={title} eyebrow="UWMA" image={image} />
      <section className="section">
        <div className="container min-w-0">
          {filters.length > 0 && (
            <div
              className="mb-8 flex min-w-0 flex-wrap items-center gap-3"
              aria-label="Фільтри архіву"
            >
              <span className="font-bold">Фільтрувати за:</span>
              <span className="rounded-lg border border-blue bg-blue px-4 py-2 text-sm font-semibold text-white">
                Усі
              </span>
              {filters.map((filter) => (
                <span
                  key={filter}
                  className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-blue"
                >
                  {filter}
                </span>
              ))}
            </div>
          )}
          <div data-motion="fade-in">{children}</div>
        </div>
      </section>
    </>
  );
}
