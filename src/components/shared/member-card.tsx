import Link from 'next/link';

import { CardImage } from '@/components/shared/responsive-image';
import { media } from '@/data/media';
import type { Member } from '@/types/content';

export function MemberCard({ member }: { member: Member }) {
  const href = `/members/${member.slug}`;

  return (
    <article data-motion="scale" className="surface-card group min-w-0 p-5 text-center">
      <Link
        href={href}
        className="mb-4 block overflow-hidden rounded-xl no-underline"
      >
        <CardImage image={media.collaboration} className="aspect-[3/2]" />
        <span className="sr-only">{member.name}</span>
      </Link>
      <h2 className="[overflow-wrap:anywhere] text-lg font-bold">
        <Link href={href} className="text-blue-dark no-underline hover:text-blue">
          {member.name}
        </Link>
      </h2>
      <p className="m-0 text-xs font-bold text-muted uppercase">{member.type}</p>
    </article>
  );
}
