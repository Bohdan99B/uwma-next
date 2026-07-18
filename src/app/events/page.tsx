import type { Metadata } from 'next';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { EventCard } from '@/components/shared/event-card';
import { media } from '@/data/media';
import { events } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Події',
  description: 'Події, зустрічі та робочі групи UWMA.',
};

export default function EventsPage() {
  return (
    <ArchiveLayout title="Найближчі події" image={media.forum}>
      <div className="grid min-w-0 grid-cols-2 gap-6 max-[900px]:grid-cols-1">
        {events.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </div>
    </ArchiveLayout>
  );
}
