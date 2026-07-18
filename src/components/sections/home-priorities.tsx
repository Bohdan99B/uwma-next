import { CardImage, MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { TextLink } from '@/components/ui/text-link';
import { TopicIcon } from '@/components/ui/topic-icon';
import { getTopicMedia, media } from '@/data/media';
import {
  association,
  governance,
  membershipBenefits,
  strategicDirections,
} from '@/data/site-content';

export function HomePriorities() {
  return (
    <>
      <section className="section section-wash">
        <div className="container grid min-w-0 grid-cols-[minmax(140px,.45fr)_minmax(0,1.25fr)_minmax(280px,.8fr)] items-center gap-[clamp(1.5rem,4vw,4rem)] max-[1023px]:grid-cols-[minmax(140px,.4fr)_minmax(0,1.6fr)] max-[767px]:grid-cols-1">
          <p data-motion="fade-in" className="eyebrow">
            Місія
          </p>
          <div data-motion="from-left" className="min-w-0 max-w-4xl">
            <h2>
              <HighlightedText text={association.missionTitle} />
            </h2>
            <p>{association.mission}</p>
            <TextLink href="/about">Про асоціацію</TextLink>
          </div>
          <MediaBlock
            image={media.association}
            ratio="landscape"
            className="max-[1023px]:col-span-2 max-[767px]:col-span-1"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div data-motion="heading" className="section-heading">
            <div>
              <p className="eyebrow">Структура управління</p>
              <h2>
                <HighlightedText text="Як влаштована асоціація" />
              </h2>
            </div>
            <TextLink href="/governance">Докладніше про структуру</TextLink>
          </div>
          <div
            data-stagger
            className="grid min-w-0 grid-cols-4 gap-5 max-[1080px]:grid-cols-2 max-[767px]:grid-cols-1"
          >
            {governance.map((item) => (
              <article key={item.title} className="surface-card min-w-0 p-6">
                <span className="mb-5 grid size-11 place-items-center rounded-xl bg-blue-soft text-sm font-bold text-blue">
                  <TopicIcon label={item.title} />
                </span>
                <h3>{item.title}</h3>
                <p className="mb-0">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-wash">
        <div className="container rounded-3xl bg-[linear-gradient(180deg,#f4f8ff_0%,#edf4ff_100%)] p-10 max-[767px]:p-5">
          <div data-motion="heading" className="section-heading">
            <div>
              <p className="eyebrow">Стратегічні напрями</p>
              <h2>
                <HighlightedText text="Напрями, що формують професійний ринок" />
              </h2>
            </div>
            <TextLink href="/directions">Усі напрями діяльності</TextLink>
          </div>
          <div
            data-stagger
            className="grid min-w-0 grid-cols-3 gap-5 max-[1080px]:grid-cols-2 max-[767px]:grid-cols-1"
          >
            {strategicDirections.map((direction) => (
              <article
                key={direction.title}
                className="surface-card group flex min-w-0 flex-col overflow-hidden"
              >
                <CardImage image={getTopicMedia(direction.title)} />
                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <span className="mb-5 grid size-11 place-items-center rounded-xl bg-green-soft text-sm font-bold text-green-dark">
                    <TopicIcon label={direction.title} />
                  </span>
                  <h3 className="[overflow-wrap:anywhere]">{direction.title}</h3>
                  <p>{direction.description}</p>
                  {direction.href && (
                    <div className="mt-auto">
                      <TextLink href={direction.href}>
                        {direction.linkLabel ?? 'Докладніше'}
                      </TextLink>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div
          data-motion="scale"
          className="container grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(280px,.82fr)_minmax(260px,.7fr)] items-center gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#67ad45_0%,#75bd72_30%,#5f9fe5_65%,#3874d9_100%)] p-10 text-white shadow-card max-[1080px]:grid-cols-1 max-[767px]:p-6"
        >
          <div className="min-w-0">
            <p className="eyebrow text-[#cdebd7]">Переваги членства</p>
            <h2 className="text-white">
              <HighlightedText
                text="Компанії отримують представництво, експертизу й доступ до професійного діалогу."
                variant="marker"
              />
            </h2>
            <ButtonLink href="/join">Вступити до UWMA</ButtonLink>
          </div>
          <ol data-stagger className="m-0 grid min-w-0 list-none gap-4 p-0">
            {membershipBenefits.map((benefit) => (
              <li
                key={benefit.title}
                className="grid min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 rounded-xl bg-white/12 p-4"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-white/90 font-bold text-blue">
                  <TopicIcon label={benefit.title} className="size-5" />
                </span>
                <span>{benefit.description}</span>
              </li>
            ))}
          </ol>
          <MediaBlock
            image={media.collaboration}
            ratio="square"
            className="border-white/25 max-[1080px]:aspect-video"
          />
        </div>
      </section>
    </>
  );
}
