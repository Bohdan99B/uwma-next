import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { media } from '@/data/media';
import { people } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type PersonPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return people.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PersonPageProps): Promise<Metadata> {
  const person = findBySlug(people, (await params).slug);
  return person ? { title: person.name, description: person.excerpt } : {};
}

export default async function PersonPage({ params }: PersonPageProps) {
  const person = findBySlug(people, (await params).slug);

  if (!person) {
    notFound();
  }

  return (
    <DetailLayout
      title={person.name}
      description={person.excerpt}
      image={media.association}
      facts={[
        { label: 'Посада', value: person.position },
        { label: 'Роль', value: person.role },
      ]}
    >
      <p>{person.excerpt}</p>
    </DetailLayout>
  );
}
