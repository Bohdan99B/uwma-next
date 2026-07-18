import { HeroVisual } from '@/components/shared/responsive-image';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { media, type SiteImage } from '@/data/media';

type PageHeroProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  image?: SiteImage;
};

export function PageHero({
  title,
  description,
  eyebrow = 'UWMA',
  image = media.ecoInfinity,
}: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-[radial-gradient(circle_at_82%_22%,rgba(101,173,69,.13),transparent_22%),radial-gradient(circle_at_72%_55%,rgba(37,99,216,.11),transparent_32%),linear-gradient(180deg,rgba(255,255,255,.72)_0%,rgba(241,246,255,.55)_100%)] py-[clamp(3rem,6vw,5.5rem)]">
      <div
        aria-hidden="true"
        className="absolute top-16 right-[4%] size-20 rounded-[70%_0_70%_0] border border-green/15 bg-green-soft/60 rotate-12 max-[767px]:hidden"
      />
      <div className="container relative grid min-w-0 grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)] items-center gap-[clamp(2rem,5vw,5rem)] max-[767px]:grid-cols-1">
        <div data-motion="from-left" className="min-w-0">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="max-w-5xl [overflow-wrap:anywhere] text-[clamp(2.6rem,4.8vw,4.5rem)] max-[767px]:text-[clamp(2.15rem,10vw,2.7rem)]">
            <HighlightedText text={title} variant="marker" />
          </h1>
          {description && (
            <p className="mt-6 max-w-3xl text-[1.1rem] leading-relaxed text-[#4e5c72] max-[480px]:text-base">
              {description}
            </p>
          )}
        </div>
        <div data-motion="image">
          <HeroVisual image={image} eager className="max-[767px]:aspect-video" />
        </div>
      </div>
    </header>
  );
}
