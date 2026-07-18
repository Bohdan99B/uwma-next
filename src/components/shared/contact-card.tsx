import { Mail, MessageCircle, Phone, Send } from 'lucide-react';

export const olegContact = {
  name: 'Олег',
  position: 'Маркетолог',
  phoneDisplay: '+38 (067) 173-25-32',
  phoneHref: 'tel:+380671732532',
  email: 'bozheikoo@gmail.com',
  telegram: 'https://t.me/+380671732532',
  whatsapp: 'https://wa.me/380671732532',
} as const;

const actionClass =
  'contact-action grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-blue no-underline shadow-[0_6px_16px_rgba(22,53,89,.06)] transition-[color,background-color,border-color,transform,box-shadow] hover:-translate-y-0.5 hover:border-blue/30 hover:bg-blue-soft hover:text-blue-dark hover:shadow-[0_10px_22px_rgba(22,53,89,.12)]';

export function ContactCard() {
  return (
    <article
      data-motion="from-right"
      className="surface-card min-w-0 overflow-hidden border-blue/15 bg-[linear-gradient(145deg,#fff,#f2f7ff)] p-7 max-[480px]:p-5"
    >
      <div className="flex min-w-0 items-start gap-4">
        <span
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#65ad45,#2563d8)] text-xl font-bold text-white"
        >
          О
        </span>
        <div className="min-w-0">
          <p className="mb-1 text-2xl font-bold text-ink">{olegContact.name}</p>
          <p className="mb-0 text-sm font-semibold text-green-dark">{olegContact.position}</p>
        </div>
      </div>

      <dl className="mt-6 mb-0 grid min-w-0 gap-3">
        <div className="grid min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3">
          <Phone aria-hidden="true" className="size-5 text-green-dark" strokeWidth={2} />
          <dd className="m-0 min-w-0">
            <a
              href={olegContact.phoneHref}
              className="font-semibold text-ink [overflow-wrap:anywhere] no-underline hover:text-blue"
            >
              {olegContact.phoneDisplay}
            </a>
          </dd>
        </div>
        <div className="grid min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3">
          <Mail aria-hidden="true" className="size-5 text-blue" strokeWidth={2} />
          <dd className="m-0 min-w-0">
            <a
              href={`mailto:${olegContact.email}`}
              className="font-semibold text-ink [overflow-wrap:anywhere] no-underline hover:text-blue"
            >
              {olegContact.email}
            </a>
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3" aria-label="Способи зв’язку з Олегом">
        <a
          href={olegContact.phoneHref}
          className={actionClass}
          aria-label="Зателефонувати Олегу"
          title="Зателефонувати"
        >
          <Phone aria-hidden="true" className="size-5" strokeWidth={2} />
        </a>
        <a
          href={olegContact.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClass}
          aria-label="Написати Олегу в Telegram"
          title="Telegram"
        >
          <Send aria-hidden="true" className="size-5" strokeWidth={2} />
        </a>
        <a
          href={olegContact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClass}
          aria-label="Написати Олегу у WhatsApp"
          title="WhatsApp"
        >
          <MessageCircle aria-hidden="true" className="size-5" strokeWidth={2} />
        </a>
        <a
          href={`mailto:${olegContact.email}`}
          className={actionClass}
          aria-label="Написати Олегу електронною поштою"
          title="Email"
        >
          <Mail aria-hidden="true" className="size-5" strokeWidth={2} />
        </a>
      </div>
    </article>
  );
}
