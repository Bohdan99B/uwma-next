import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DetailLayout } from '@/components/shared/detail-layout';
import { ButtonLink } from '@/components/ui/button-link';
import { media } from '@/data/media';
import { members } from '@/data/site-content';
import { findBySlug } from '@/lib/content';

type MemberPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return members.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const member = findBySlug(members, (await params).slug);
  return member ? { title: member.name, description: member.excerpt } : {};
}

export default async function MemberPage({ params }: MemberPageProps) {
  const member = findBySlug(members, (await params).slug);

  if (!member) {
    notFound();
  }

  return (
    <DetailLayout
      title={member.name}
      description={member.excerpt}
      image={media.collaboration}
      facts={[
        { label: 'Регіон', value: member.region },
        { label: 'Послуги', value: member.services },
        { label: 'Статус участі', value: member.membership },
      ]}
      action={
        member.website ? (
          <a
            href={member.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[9px] bg-green px-5 py-3 font-bold text-white no-underline hover:bg-green-dark"
          >
            Відвідати сайт
          </a>
        ) : (
          <ButtonLink href="/contact" className="w-full">
            Зв’язатися
          </ButtonLink>
        )
      }
    >
      <p>{member.body}</p>
    </DetailLayout>
  );
}
