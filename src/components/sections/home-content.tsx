import { EventCard } from '@/components/shared/event-card';
import { MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { TextLink } from '@/components/ui/text-link';
import { TopicIcon } from '@/components/ui/topic-icon';
import { media } from '@/data/media';
import { analyticsCategories, association, events, forum } from '@/data/site-content';

export function HomeContent() {
  return (
    <>
      <section className="section section-wash">
        <div
          data-motion="scale"
          className="container grid min-w-0 grid-cols-[1.1fr_.9fr] gap-10 overflow-hidden rounded-3xl bg-blue-dark p-10 text-white shadow-card max-[1080px]:grid-cols-1 max-[767px]:p-6"
        >
          <div data-motion="from-left" className="min-w-0">
            <p className="eyebrow text-[#cdebd7]">Подія UWMA</p>
            <h2 className="text-white">
              <HighlightedText text={forum.title} variant="marker" />
            </h2>
            <p className="text-xl font-bold text-[#cdebd7]">{forum.tagline}</p>
            <p className="max-w-2xl text-blue-soft">{forum.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href={`mailto:${association.email}?subject=Реєстрація на ${forum.title}`}
                variant="light"
              >
                Зареєструватися
              </ButtonLink>
              <ButtonLink
                href={`mailto:${association.email}?subject=Партнерство ${forum.title}`}
                variant="secondary"
              >
                Стати партнером
              </ButtonLink>
              <ButtonLink href="/forum" variant="secondary">
                Програма форуму
              </ButtonLink>
            </div>
          </div>
          <div data-motion="from-right" className="grid min-w-0 gap-5">
            <MediaBlock image={media.forum} ratio="landscape" className="border-white/20" />
            <dl className="m-0 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              {[
                ['Дата', forum.date],
                ['Місце', forum.place],
                ['Формат', forum.format],
                ['Учасники', forum.capacity],
                ['Програма дня', forum.programme],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-white/20 py-3 last:border-0">
                  <dt className="text-xs font-bold tracking-wider text-[#cdebd7] uppercase">
                    {label}
                  </dt>
                  <dd className="m-0 [overflow-wrap:anywhere] font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section-wash-blue">
        <div className="container">
          <div data-motion="heading" className="section-heading">
            <div>
              <p className="eyebrow">Аналітичний центр</p>
              <h2>
                <HighlightedText text="Аналітичний центр UWMA" />
              </h2>
              <p className="mt-4 max-w-3xl">
                Майданчик, де асоціація фіксує офіційну позицію галузі: реакції на законопроєкти,
                роз’яснення нових вимог EPR та ESG, а також власні дослідження ринку управління
                відходами в Україні.
              </p>
            </div>
            <TextLink href="/analytical-center">Усі публікації</TextLink>
          </div>
          <MediaBlock image={media.policy} className="mb-8 max-[767px]:aspect-video" ratio="wide" />
          <div
            data-stagger
            className="grid min-w-0 grid-cols-4 gap-5 max-[1080px]:grid-cols-2 max-[767px]:grid-cols-1"
          >
            {analyticsCategories.map((category) => (
              <article key={category.title} className="surface-card p-6">
                <span className="mb-5 grid size-11 place-items-center rounded-xl bg-blue-soft text-sm font-bold text-blue">
                  <TopicIcon label={category.title} />
                </span>
                <h3 className="text-lg">{category.title}</h3>
                <p className="mb-0">{category.description}</p>
              </article>
            ))}
          </div>
          <p
            data-motion="fade-in"
            className="mt-6 rounded-2xl border border-line bg-white p-6 text-center"
          >
            Розділ наповнюється редакційною командою UWMA. Перші позиції та огляди з’являться
            найближчим часом.
          </p>
        </div>
      </section>

      <section className="section section-wash">
        <div className="container">
          <div data-motion="heading" className="section-heading">
            <h2>
              <HighlightedText text="Найближчі події" />
            </h2>
            <TextLink href="/events">Усі події</TextLink>
          </div>
          <div data-stagger className="grid min-w-0 grid-cols-2 gap-6 max-[900px]:grid-cols-1">
            {events.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-wash-green">
        <div className="container">
          <div data-motion="heading" className="section-heading">
            <div>
              <p className="eyebrow">Професійна спільнота</p>
              <h2>
                <HighlightedText text="Учасники асоціації" />
              </h2>
            </div>
            <TextLink href="/join">Стати учасником</TextLink>
          </div>
          <div
            data-motion="scale"
            className="surface-card grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(280px,.7fr)] items-center gap-8 p-8 max-[767px]:grid-cols-1 max-[480px]:p-5"
          >
            <div className="min-w-0">
              <p>Каталог учасників буде опубліковано після підтвердження профілів компаній.</p>
              <ButtonLink href="/members">Перейти до розділу учасників</ButtonLink>
            </div>
            <MediaBlock image={media.collaboration} ratio="landscape" />
          </div>
        </div>
      </section>
    </>
  );
}
