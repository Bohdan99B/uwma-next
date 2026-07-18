import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { ButtonLink } from '@/components/ui/button-link';
import { media } from '@/data/media';
import { documents } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type DocumentPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return documents.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DocumentPageProps): Promise<Metadata> {
  const document = findBySlug(documents, (await params).slug);
  return document ? { title: document.title, description: document.excerpt } : {};
}

export default async function DocumentPage({ params }: DocumentPageProps) {
  const document = findBySlug(documents, (await params).slug);

  if (!document) {
    notFound();
  }

  return (
    <DetailLayout
      title={document.title}
      description={document.excerpt}
      image={media.policy}
      facts={[
        { label: 'Опубліковано', value: document.date },
        { label: 'Мова', value: document.language },
      ]}
      action={
        <ButtonLink href="/analytical-center" className="w-full">
          Аналітичний центр
        </ButtonLink>
      }
    >
      <p>{document.body}</p>
    </DetailLayout>
  );
}
