import { MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import type { SiteImage } from '@/data/media';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  image?: SiteImage;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  image,
}: EmptyStateProps) {
  return (
    <div
      data-motion="scale"
      className="surface-card grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(280px,.75fr)] items-center gap-8 bg-[radial-gradient(circle_at_50%_0%,rgba(101,173,69,.1),transparent_35%),#fff] p-8 max-[767px]:grid-cols-1 max-[480px]:p-5"
    >
      <div className="min-w-0">
        <h2>
          <HighlightedText text={title} />
        </h2>
        <p className="max-w-2xl">{description}</p>
        <ButtonLink href={actionHref}>{actionLabel}</ButtonLink>
      </div>
      {image && <MediaBlock image={image} ratio="landscape" className="w-full" />}
    </div>
  );
}
