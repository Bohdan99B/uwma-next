import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { AnimatedCounter } from '@/components/motion/animated-counter';
import { ContactSection } from '@/components/sections/contact-section';
import { PageHero } from '@/components/shared/page-hero';
import { CardImage, MediaBlock } from '@/components/shared/responsive-image';
import { ButtonLink } from '@/components/ui/button-link';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { TextLink } from '@/components/ui/text-link';
import { TopicIcon } from '@/components/ui/topic-icon';
import { getLandingHeroMedia, getLandingSectionMedia, getTopicMedia } from '@/data/media';
import { landingPages } from '@/data/site-content';
import { findBySlug } from '@/lib/content';
import type { ContentItem, ContentSection } from '@/types/content';

type LandingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return landingPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: LandingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = findBySlug(landingPages, slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.slug}`,
    },
  };
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { slug } = await params;
  const page = findBySlug(landingPages, slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={page.title}
        description={page.description}
        eyebrow={page.eyebrow}
        image={getLandingHeroMedia(page.slug)}
      />
      {page.actions && page.actions.length > 0 && (
        <div className="container flex min-w-0 flex-wrap gap-3 pt-8 max-[480px]:grid max-[480px]:grid-cols-1">
          {page.actions.map((action, index) => (
            <ButtonLink
              key={`${action.href}-${action.label}`}
              href={action.href}
              variant={index === 0 ? 'primary' : 'secondary'}
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      )}
      {page.slug === 'contact' && <ContactSection />}
      {page.sections.map((section, index) => (
        <LandingSection
          key={`${section.title}-${index}`}
          section={section}
          index={index}
          slug={page.slug}
        />
      ))}
    </>
  );
}

function LandingSection({
  section,
  index,
  slug,
}: {
  section: ContentSection;
  index: number;
  slug: string;
}) {
  const sectionImage = getLandingSectionMedia(slug, index);

  return (
    <section
      id={section.id}
      className={`section scroll-mt-24 ${index % 2 === 1 ? 'section-wash' : ''}`}
    >
      <div className="container min-w-0">
        <div data-motion="heading" className="section-heading">
          <div className="max-w-4xl">
            {section.eyebrow && <p className="eyebrow">{section.eyebrow}</p>}
            <h2>
              <HighlightedText text={section.title} />
            </h2>
            {section.description && (
              <p className="mt-4 max-w-3xl text-[1.05rem]">{section.description}</p>
            )}
          </div>
        </div>

        <MediaBlock
          image={sectionImage}
          className="mb-9 max-[767px]:aspect-video"
          ratio={section.items ? 'wide' : 'landscape'}
        />

        {section.paragraphs && (
          <div data-motion="fade-up" className="prose min-w-0 [overflow-wrap:anywhere]">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}

        {section.items && <ContentItems items={section.items} layout={section.layout} />}

        {section.actions && section.actions.length > 0 && (
          <div className="mt-8 flex min-w-0 flex-wrap gap-3 max-[480px]:grid max-[480px]:grid-cols-1">
            {section.actions.map((action, actionIndex) => (
              <ButtonLink
                key={`${action.href}-${action.label}`}
                href={action.href}
                variant={actionIndex === 0 ? 'primary' : 'secondary'}
              >
                {action.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ContentItems({
  items,
  layout = 'cards',
}: {
  items: ContentItem[];
  layout?: ContentSection['layout'];
}) {
  if (layout === 'faq') {
    return (
      <div
        data-stagger
        className="max-w-4xl overflow-hidden rounded-2xl border border-line bg-white"
      >
        {items.map((item) => (
          <details
            key={item.title}
            className="group border-b border-line px-6 py-5 last:border-b-0"
          >
            <summary className="cursor-pointer list-none pr-8 text-lg font-bold text-blue-dark marker:hidden">
              {item.title}
            </summary>
            <p className="mt-4 mb-0 text-muted">{item.description}</p>
          </details>
        ))}
      </div>
    );
  }

  if (layout === 'steps') {
    return (
      <ol data-stagger className="process-list m-0 grid max-w-4xl min-w-0 list-none gap-4 p-0">
        {items.map((item, index) => (
          <li
            key={item.title}
            className="surface-card grid min-w-0 grid-cols-[4rem_minmax(0,1fr)] gap-5 p-6 max-[480px]:grid-cols-[3rem_minmax(0,1fr)] max-[480px]:gap-3 max-[480px]:p-5"
          >
            <span className="grid size-12 place-items-center rounded-xl bg-green-soft text-lg font-bold text-green-dark">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <h3 className="flex items-start gap-2">
                <TopicIcon label={item.title} className="mt-0.5 size-5 shrink-0 text-green-dark" />
                <span>{item.title}</span>
              </h3>
              <p className="mb-0">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  const columns = layout === 'stats' ? 'grid-cols-4' : 'grid-cols-3';

  return (
    <div
      data-stagger
      className={`grid min-w-0 ${columns} gap-5 max-[1080px]:grid-cols-2 max-[767px]:grid-cols-1`}
    >
      {items.map((item) => (
        <article
          id={item.id}
          key={item.title}
          data-counter-card={layout === 'stats' ? '' : undefined}
          className={`surface-card group min-w-0 scroll-mt-28 ${
            layout === 'stats' ? 'p-6' : 'overflow-hidden'
          }`}
        >
          {layout !== 'stats' && <CardImage image={getTopicMedia(item.title)} />}
          <div className={layout === 'stats' ? '' : 'min-w-0 p-6'}>
            {item.meta && <p className="eyebrow mb-3 text-orange">{item.meta}</p>}
            {layout === 'stats' ? (
              <>
                <TopicIcon label={item.description} className="mb-4 size-6 text-green-dark" />
                <h3 className="text-3xl text-blue [overflow-wrap:anywhere]">
                  <AnimatedCounter value={item.title} />
                </h3>
              </>
            ) : (
              <h3 className="flex items-start gap-2 [overflow-wrap:anywhere]">
                <TopicIcon label={item.title} className="mt-0.5 size-5 shrink-0 text-green-dark" />
                <span>{item.title}</span>
              </h3>
            )}
            <p className="mb-0">{item.description}</p>
            {item.href && (
              <div className="mt-5">
                <TextLink href={item.href}>{item.linkLabel ?? 'Докладніше'}</TextLink>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
