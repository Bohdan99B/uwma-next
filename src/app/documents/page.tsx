import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { EmptyState } from '@/components/shared/empty-state';
import { ButtonLink } from '@/components/ui/button-link';
import { media } from '@/data/media';
import { documents } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Документи',
  description: 'Документи, звіти та аналітичні матеріали UWMA.',
};

export default function DocumentsPage() {
  return (
    <ArchiveLayout title="Документи та шаблони" image={media.policy}>
      {documents.length > 0 ? (
        <div>
          {documents.map((document) => (
            <article
              key={document.slug}
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 border-b border-line bg-white p-5 first:rounded-t-2xl last:rounded-b-2xl max-[767px]:grid-cols-[auto_minmax(0,1fr)] max-[480px]:gap-3 max-[480px]:p-4"
            >
              <span className="grid size-14 place-items-center rounded-xl bg-blue-soft text-xs font-bold text-blue">
                <FileText aria-hidden="true" className="size-6" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="mb-1 text-xs font-bold text-muted uppercase">
                  {document.type} · {document.date}
                </p>
                <h2 className="m-0 [overflow-wrap:anywhere] text-xl">
                  <Link
                    href={`/documents/${document.slug}`}
                    className="text-blue-dark no-underline hover:text-blue"
                  >
                    {document.title}
                  </Link>
                </h2>
              </div>
              <ButtonLink
                href={`/documents/${document.slug}`}
                variant="secondary"
                className="max-[767px]:col-start-2"
              >
                Відкрити
              </ButtonLink>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Матеріали готуються"
          description="У цьому розділі будуть опубліковані галузеві рекомендації, шаблони документів і робочі процедури для учасників асоціації."
          actionLabel="Аналітичний центр"
          actionHref="/analytical-center"
          image={media.collectionBins}
        />
      )}
    </ArchiveLayout>
  );
}
