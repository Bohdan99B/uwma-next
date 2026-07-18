import { MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { media } from '@/data/media';

export function CtaSection() {
  return (
    <section className="section-wash pb-24 max-[1023px]:pb-18 max-[767px]:pb-13">
      <div
        data-motion="scale"
        className="container grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(240px,.35fr)] items-center gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#67ad45_0%,#75bd72_30%,#5f9fe5_65%,#3874d9_100%)] p-10 text-white max-[767px]:grid-cols-1 max-[767px]:p-6"
      >
        <div className="min-w-0">
          <h2 className="max-w-3xl text-white">
            <HighlightedText
              text="Станьте частиною асоціації, що формує майбутнє галузі управління відходами в Україні."
              variant="marker"
            />
          </h2>
          <ButtonLink href="/join" variant="light">
            Вступити до асоціації
          </ButtonLink>
        </div>
        <MediaBlock
          image={media.collaboration}
          ratio="square"
          className="border-white/25 max-[767px]:aspect-video"
        />
      </div>
    </section>
  );
}
