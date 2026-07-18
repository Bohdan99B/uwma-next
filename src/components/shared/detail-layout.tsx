import type { ReactNode } from 'react';

import { PageHero } from '@/components/shared/page-hero';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { TopicIcon } from '@/components/ui/topic-icon';
import type { SiteImage } from '@/data/media';

type Fact = {
  label: string;
  value: string;
};

type DetailLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
  facts?: Fact[];
  action?: ReactNode;
  image?: SiteImage;
};

export function DetailLayout({
  title,
  description,
  children,
  facts = [],
  action,
  image,
}: DetailLayoutProps) {
  return (
    <>
      <PageHero title={title} description={description} image={image} />
      <section className="section">
        <div className="container grid min-w-0 grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] items-start gap-[clamp(2rem,6vw,6rem)] max-[767px]:grid-cols-1">
          <article
            data-motion="from-left"
            className="prose min-w-0 [overflow-wrap:anywhere] rounded-2xl border border-line bg-white p-8 shadow-[0_8px_24px_rgba(22,53,89,.04)] max-[480px]:p-5"
          >
            {children}
          </article>
          {(facts.length > 0 || action) && (
            <aside
              data-motion="from-right"
              className="sticky top-28 rounded-2xl border border-line bg-white p-6 shadow-[0_12px_30px_rgba(7,59,99,.08)] max-[767px]:static"
            >
              <span className="mb-4 block h-1.5 w-14 rounded-full bg-green" />
              <h2 className="text-xl font-bold">
                <HighlightedText text="Деталі" variant="underline" />
              </h2>
              {facts.length > 0 && (
                <dl className="mb-6">
                  {facts.map((fact) => (
                    <div key={fact.label} className="border-b border-line py-3">
                      <dt className="flex items-center gap-2 text-xs font-bold text-muted uppercase">
                        <TopicIcon label={fact.label} className="size-4 shrink-0 text-green-dark" />
                        {fact.label}
                      </dt>
                      <dd className="m-0 [overflow-wrap:anywhere] font-bold">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {action}
            </aside>
          )}
        </div>
      </section>
    </>
  );
}
