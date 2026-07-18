import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { getEventMedia } from '@/data/media';
import { events } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type EventPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const event = findBySlug(events, (await params).slug);
  return event ? { title: event.title, description: event.excerpt } : {};
}

export default async function EventPage({ params }: EventPageProps) {
  const event = findBySlug(events, (await params).slug);

  if (!event) {
    notFound();
  }

  return (
    <DetailLayout
      title={event.title}
      description={event.excerpt}
      image={getEventMedia(event.slug)}
      facts={[
        { label: 'Початок', value: event.starts },
        { label: 'Завершення', value: event.ends },
        { label: 'Місце', value: event.location },
        { label: 'Формат', value: event.format },
        { label: 'Статус', value: event.status },
        ...(event.capacity ? [{ label: 'Учасники', value: event.capacity }] : []),
      ]}
      action={
        <div className="grid gap-3">
          {(event.actions ?? [{ label: 'Зв’язатися', href: '/contact' }]).map((action) => (
            <ButtonLink
              key={`${action.href}-${action.label}`}
              href={action.href}
              className="w-full"
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      }
    >
      <p>{event.body}</p>
      {event.programme && (
        <>
          <h2>
            <HighlightedText text="Програма дня" />
          </h2>
          <p>{event.programme}</p>
        </>
      )}
    </DetailLayout>
  );
}
