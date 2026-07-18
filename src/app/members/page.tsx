import type { Metadata } from 'next';

import { ArchiveLayout } from '@/components/shared/archive-layout';
import { EmptyState } from '@/components/shared/empty-state';
import { MemberCard } from '@/components/shared/member-card';
import { media } from '@/data/media';
import { members } from '@/data/site-content';

export const metadata: Metadata = {
  title: 'Учасники асоціації',
  description: 'Каталог учасників Української асоціації управління відходами.',
};

export default function MembersPage() {
  return (
    <ArchiveLayout title="Учасники асоціації" image={media.collaboration}>
      {members.length > 0 ? (
        <div className="grid grid-cols-4 gap-6 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1">
          {members.map((member) => (
            <MemberCard key={member.slug} member={member} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Каталог готується до публікації"
          description="Профілі компаній з’являться тут після підтвердження інформації учасниками асоціації."
          actionLabel="Як стати учасником"
          actionHref="/join#how-to-join"
          image={media.workingGroup}
        />
      )}
    </ArchiveLayout>
  );
}
