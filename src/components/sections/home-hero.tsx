import Image from 'next/image';

import { AnimatedCounter } from '@/components/motion/animated-counter';
import { ButtonLink } from '@/components/ui/button-link';
import { TopicIcon } from '@/components/ui/topic-icon';
import { association, associationStats } from '@/data/site-content';

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_75%_30%,rgba(109,158,244,.13),transparent_38%),linear-gradient(180deg,rgba(255,255,255,.72)_0%,rgba(248,251,255,.5)_100%)]">
      <div className="container-wide grid min-h-[680px] grid-cols-[minmax(420px,5fr)_minmax(520px,7fr)] items-center gap-6 py-16 max-[1100px]:grid-cols-[minmax(380px,5fr)_minmax(440px,6fr)] max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:pt-20 max-[767px]:pt-14">
        <div className="hero-sequence relative z-10 max-w-[650px]">
          <p className="eyebrow">{association.heroEyebrow}</p>
          <h1 className="mb-7">
            <span className="block">Від хаосу</span>
            <span className="block">
              до <span className="text-green">системи</span>
            </span>
            <span className="block text-[.72em] leading-[1.08] tracking-[-.035em]">
              в управлінні відходами.
            </span>
          </h1>
          <p className="max-w-[620px] text-[clamp(1rem,1.25vw,1.1rem)] text-[#4e5c72]">
            {association.heroDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 max-[480px]:grid max-[480px]:grid-cols-1">
            <ButtonLink href="/join">Вступити до асоціації</ButtonLink>
            <ButtonLink href="/analytical-center" variant="secondary">
              Позиції UWMA
            </ButtonLink>
          </div>
        </div>

        <div
          data-motion="image"
          className="hero-visual relative min-w-0 max-[900px]:mx-auto max-[900px]:-mt-6 max-[900px]:max-w-[720px] max-[767px]:mt-0"
        >
          <div
            aria-hidden="true"
            className="absolute top-[12%] right-[4%] size-4 rounded-[80%_0_80%_0] bg-green/70 [animation:float_5s_ease-in-out_infinite]"
          />
          <div className="hero-media-mask">
            <Image
              src="/images/home/eco-infinity.webp"
              alt="Eco-tech композиція з символом циркулярної економіки, містом і зеленими насадженнями"
              width={1448}
              height={1086}
              loading="eager"
              quality={84}
              sizes="(max-width: 900px) 92vw, 58vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="container-wide relative z-10 -mt-8 pb-14 max-[900px]:mt-0">
        <dl
          data-stagger
          className="grid grid-cols-4 rounded-[18px] border border-[#edf2f7] bg-white/90 px-3 py-4 shadow-[0_14px_40px_rgba(37,71,112,.07)] backdrop-blur max-[767px]:grid-cols-2"
        >
          {associationStats.map((stat) => (
            <div
              key={stat.title}
              data-counter-card
              className="border-r border-[#edf2f7] px-5 py-3 last:border-0 max-[767px]:border-b max-[767px]:nth-[2n]:border-r-0 max-[767px]:nth-[n+3]:border-b-0 max-[480px]:px-3"
            >
              <dt className="flex items-center gap-2 text-2xl font-bold tracking-tight text-blue max-[480px]:text-xl">
                <TopicIcon label={stat.description} className="size-5 shrink-0 text-green-dark" />
                <AnimatedCounter value={stat.title} />
              </dt>
              <dd className="m-0 mt-1 text-sm leading-snug text-muted">{stat.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
