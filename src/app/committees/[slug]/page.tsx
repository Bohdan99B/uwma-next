import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { getTopicMedia } from '@/data/media';
import { committees } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type CommitteePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return committees.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CommitteePageProps): Promise<Metadata> {
  const committee = findBySlug(committees, (await params).slug);
  return committee ? { title: committee.title, description: committee.excerpt } : {};
}

export default async function CommitteePage({ params }: CommitteePageProps) {
  const committee = findBySlug(committees, (await params).slug);

  if (!committee) {
    notFound();
  }

  return (
    <DetailLayout
      title={committee.title}
      description={committee.excerpt}
      image={getTopicMedia(committee.topic)}
    >
      <p>{committee.body}</p>
    </DetailLayout>
  );
}
