import type { Metadata } from 'next';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { ContentCard } from '@/components/shared/content-card';
import { EmptyState } from '@/components/shared/empty-state';
import { media } from '@/data/media';
import { newsItems } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Новини',
  description: 'Новини Української асоціації управління відходами.',
};

export default function NewsPage() {
  return (
    <ArchiveLayout title="Новини UWMA" image={media.recycling}>
      {newsItems.length > 0 ? (
        <div className="grid grid-cols-3 gap-6 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1">
          {newsItems.map((item) => (
            <ContentCard
              key={item.slug}
              href={`/news/${item.slug}`}
              title={item.title}
              excerpt={item.excerpt}
              date={item.date}
              topics={item.topics}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Публікації готуються"
          description="Новини щодо законодавства, позицій асоціації та подій галузі з’являться після редакційного наповнення."
          actionLabel="Підписатися на розсилку"
          actionHref="/contact#newsletter"
          image={media.environmentPanel}
        />
      )}
    </ArchiveLayout>
  );
}
