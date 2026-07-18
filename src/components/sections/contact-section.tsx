import { Mail, Users } from 'lucide-react';

import { ContactCard } from '@/components/shared/contact-card';
import { HighlightedText } from '@/components/ui/highlighted-text';
import { association } from '@/data/site-content';

export function ContactSection({ home = false }: { home?: boolean }) {
  return (
    <section className={`section ${home ? 'section-wash-blue' : 'section-wash'}`}>
      <div className="container">
        <div data-motion="heading" className="section-heading">
          <div>
            <p className="eyebrow">{home ? 'Прямий контакт' : 'Команда UWMA'}</p>
            <h2>
              <HighlightedText
                text={home ? 'Зв’яжіться з командою UWMA' : 'Контакти для співпраці'}
                variant="underline"
              />
            </h2>
            <p className="mt-4 max-w-3xl">
              Для загальних питань працює секретаріат асоціації, а щодо маркетингу та партнерських
              комунікацій можна звернутися безпосередньо до Олега.
            </p>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(320px,.8fr)] gap-6 max-[820px]:grid-cols-1">
          <article
            data-motion="from-left"
            className="surface-card min-w-0 bg-white p-7 max-[480px]:p-5"
          >
            <span className="mb-5 grid size-12 place-items-center rounded-xl bg-green-soft text-green-dark">
              <Users aria-hidden="true" className="size-6" strokeWidth={2} />
            </span>
            <h3>Секретаріат UWMA</h3>
            <p>Питання членства, робочих груп, документів, подій та загальної співпраці.</p>
            <a
              href={`mailto:${association.email}`}
              className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 font-semibold text-blue [overflow-wrap:anywhere] no-underline hover:text-blue-dark"
            >
              <Mail aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
              {association.email}
            </a>
          </article>
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
