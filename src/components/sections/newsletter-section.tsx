import { MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { media } from '@/data/media';
import { association } from '@/data/site-content';

export function NewsletterSection() {
  return (
    <section className="section section-wash">
      <div
        data-motion="scale"
        className="container grid min-w-0 grid-cols-[1.15fr_.8fr_.8fr] items-center gap-8 rounded-3xl border border-line bg-blue-soft p-10 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1 max-[767px]:p-6"
      >
        <div className="min-w-0">
          <p className="eyebrow text-blue">Розсилка UWMA</p>
          <h2>
            <HighlightedText text="Новини щодо законодавства, позицій і подій галузі — на пошту." />
          </h2>
        </div>
        <div className="min-w-0">
          <p>Надішліть запит секретаріату, щоб підписатися на інформаційну розсилку UWMA.</p>
          <ButtonLink href={`mailto:${association.email}?subject=Підписка на розсилку UWMA`}>
            Підписатися
          </ButtonLink>
        </div>
        <MediaBlock
          image={media.policy}
          ratio="landscape"
          className="max-[1023px]:col-span-2 max-[767px]:col-span-1"
        />
      </div>
    </section>
  );
}
