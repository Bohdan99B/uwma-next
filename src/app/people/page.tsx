import type { Metadata } from 'next';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { ContentCard } from '@/components/shared/content-card';
import { EmptyState } from '@/components/shared/empty-state';
import { media } from '@/data/media';
import { people } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Команда та експерти',
  description: 'Команда, секретаріат та експерти UWMA.',
};

export default function PeoplePage() {
  return (
    <ArchiveLayout title="Команда та експерти" image={media.association}>
      {people.length > 0 ? (
        <div className="grid grid-cols-3 gap-6 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1">
          {people.map((person) => (
            <ContentCard
              key={person.slug}
              href={`/people/${person.slug}`}
              title={person.name}
              excerpt={person.excerpt}
              date={person.date}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Інформація про команду готується"
          description="Секретаріат UWMA відповідає за комунікації, аналітику, організацію подій і взаємодію з органами влади."
          actionLabel="Зв’язатися із секретаріатом"
          actionHref="/contact"
          image={media.environmentalWorkshop}
        />
      )}
    </ArchiveLayout>
  );
}
