import Link from 'next/link';

import { CardImage } from '@/components/shared/responsive-image';
import { TextLink } from '@/components/ui/text-link';
import { getTopicMedia, type SiteImage } from '@/data/media';

type ContentCardProps = {
  href: string;
  title: string;
  excerpt: string;
  date?: string;
  topics?: string[];
  image?: SiteImage;
};

export function ContentCard({
  href,
  title,
  excerpt,
  date,
  topics = [],
  image,
}: ContentCardProps) {
  const cardImage = image ?? getTopicMedia(`${title} ${topics.join(' ')}`);

  return (
    <article data-motion="fade-up" className="surface-card group min-w-0 overflow-hidden">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden no-underline"
      >
        <CardImage image={cardImage} />
      </Link>
      <div className="min-w-0 p-5">
        {(date || topics.length > 0) && (
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-bold text-muted uppercase">
            {date && <span>{date}</span>}
            {topics.length > 0 && <span>{topics.join(', ')}</span>}
          </div>
        )}
        <h2 className="[overflow-wrap:anywhere] text-xl font-bold">
          <Link href={href} className="text-blue-dark no-underline hover:text-blue">
            {title}
          </Link>
        </h2>
        <p>{excerpt}</p>
        <TextLink href={href}>Читати далі</TextLink>
      </div>
    </article>
  );
}
