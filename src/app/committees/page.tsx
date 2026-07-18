import type { Metadata } from 'next';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { ContentCard } from '@/components/shared/content-card';
import { media } from '@/data/media';
import { committees } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Комітети',
  description: 'Робочі комітети та професійні групи UWMA.',
};

export default function CommitteesPage() {
  return (
    <ArchiveLayout title="Робочі групи" image={media.collaboration}>
      <div className="grid min-w-0 grid-cols-3 gap-6 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1">
        {committees.map((committee) => (
          <ContentCard
            key={committee.slug}
            href={`/committees/${committee.slug}`}
            title={committee.title}
            excerpt={committee.excerpt}
            date={committee.date}
            topics={[committee.topic]}
          />
        ))}
      </div>
    </ArchiveLayout>
  );
}
