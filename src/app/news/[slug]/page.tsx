import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { getTopicMedia } from '@/data/media';
import { newsItems } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type NewsPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newsItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const item = findBySlug(newsItems, (await params).slug);
  return item ? { title: item.title, description: item.excerpt } : {};
}

export default async function NewsDetailPage({ params }: NewsPageProps) {
  const item = findBySlug(newsItems, (await params).slug);

  if (!item) {
    notFound();
  }

  return (
    <DetailLayout
      title={item.title}
      description={item.excerpt}
      image={getTopicMedia(`${item.title} ${item.topics.join(' ')}`)}
    >
      <p>{item.body}</p>
    </DetailLayout>
  );
}
