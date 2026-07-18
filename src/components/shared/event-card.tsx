import Link from 'next/link';

import { CardImage } from '@/components/shared/responsive-image';
import { TextLink } from '@/components/ui/text-link';
import { getEventMedia } from '@/data/media';
import type { EventItem } from '@/types/content';

export function EventCard({ event }: { event: EventItem }) {
  const href = `/events/${event.slug}`;

  return (
    <article
      data-motion="fade-up"
      className="surface-card group grid min-w-0 grid-cols-[92px_minmax(0,1fr)] overflow-hidden max-[560px]:grid-cols-1"
    >
      <div className="relative bg-[linear-gradient(145deg,#2563d8,#174aa6)] text-white max-[560px]:grid max-[560px]:grid-cols-[84px_1fr]">
        <div className="px-3 py-6 text-center max-[560px]:flex max-[560px]:flex-col max-[560px]:justify-center max-[560px]:py-4">
          <strong className="block text-3xl leading-none">{event.day}</strong>
          <span className="mt-2 block text-xs uppercase">{event.monthYear}</span>
        </div>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
          <CardImage
            image={getEventMedia(event.slug)}
            className="aspect-[4/5] max-[560px]:aspect-[2/1]"
          />
        </Link>
      </div>
      <div className="min-w-0 p-5">
        <div className="mb-3 flex flex-wrap gap-4 text-xs font-bold uppercase">
          <span className="text-green-dark">{event.status}</span>
          <span className="text-muted">{event.location}</span>
        </div>
        <h2 className="[overflow-wrap:anywhere] text-xl font-bold">
          <Link href={href} className="text-blue-dark no-underline hover:text-blue">
            {event.title}
          </Link>
        </h2>
        <p>{event.excerpt}</p>
        <TextLink href={href}>Деталі події</TextLink>
      </div>
    </article>
  );
}
