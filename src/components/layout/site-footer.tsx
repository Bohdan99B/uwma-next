import Link from 'next/link';
import { Mail, MessageCircle, Phone, Send } from 'lucide-react';

import { SiteLogo } from '@/components/layout/site-logo';
import { olegContact } from '@/components/shared/contact-card';
import { association } from '@/data/site-content';
import { footerNavigation } from '@/data/navigation';

const footerIconLink =
  'footer-icon-link grid size-11 place-items-center rounded-xl border border-blue/15 bg-white/70 text-blue no-underline';

export function SiteFooter() {
  return (
    <footer className="site-footer overflow-hidden border-t border-line bg-[rgba(238,245,252,.7)] pt-[clamp(3.5rem,6vw,5rem)] text-muted">
      <div
        aria-hidden="true"
        className="footer-eco-shape absolute -top-24 -right-20 size-80 rounded-[42%_58%_65%_35%/48%_40%_60%_52%] bg-[radial-gradient(circle_at_35%_35%,rgba(101,173,69,.2),rgba(37,99,216,.06)_55%,transparent_72%)]"
      />
      <div className="container relative grid min-w-0 grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(300px,.85fr)] gap-[clamp(2rem,4vw,4.5rem)] max-[1180px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-[767px]:grid-cols-1 max-[767px]:gap-9">
        <div data-motion="fade-up" className="footer-column min-w-0">
          <div className="footer-logo inline-block">
            <SiteLogo />
          </div>
          <p className="mt-5 mb-2 text-sm font-semibold text-blue-dark">
            {association.englishName}
          </p>
          <p className="max-w-md text-sm">{association.footerDescription}</p>
        </div>

        <nav
          data-motion="fade-up"
          aria-label="Навігація в підвалі"
          className="footer-column min-w-0 max-[1180px]:order-3 max-[1180px]:col-span-2 max-[767px]:order-none max-[767px]:col-span-1"
        >
          <h2 className="footer-title">Розділи</h2>
          <ul
            data-stagger
            className="m-0 grid min-w-0 grid-cols-2 gap-x-7 gap-y-1.5 p-0 max-[380px]:grid-cols-1"
          >
            {footerNavigation.map((item) => (
              <li key={item.href} className="min-w-0 list-none">
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div data-motion="fade-up" className="footer-column min-w-0">
          <h2 className="footer-title">Контакти</h2>
          <p className="text-sm">
            Питання членства, документів, подій і співпраці опрацьовує команда UWMA.
          </p>
          <a
            href={`mailto:${association.email}`}
            className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 font-semibold text-blue [overflow-wrap:anywhere] no-underline hover:text-blue-dark"
          >
            <Mail aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
            {association.email}
          </a>

          <p className="mt-5 mb-2 text-sm font-bold text-ink">
            {olegContact.name} · {olegContact.position}
          </p>
          <div className="flex flex-wrap gap-2" aria-label="Контакти Олега">
            <a
              href={olegContact.phoneHref}
              className={footerIconLink}
              aria-label="Зателефонувати Олегу"
              title="Зателефонувати"
            >
              <Phone aria-hidden="true" className="size-5" strokeWidth={2} />
            </a>
            <a
              href={olegContact.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className={footerIconLink}
              aria-label="Написати Олегу в Telegram"
              title="Telegram"
            >
              <Send aria-hidden="true" className="size-5" strokeWidth={2} />
            </a>
            <a
              href={olegContact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={footerIconLink}
              aria-label="Написати Олегу у WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle aria-hidden="true" className="size-5" strokeWidth={2} />
            </a>
            <a
              href={`mailto:${olegContact.email}`}
              className={footerIconLink}
              aria-label="Написати Олегу електронною поштою"
              title="Email"
            >
              <Mail aria-hidden="true" className="size-5" strokeWidth={2} />
            </a>
          </div>

          <div className="mt-4">
            <Link href="/contact" className="footer-link font-semibold text-ink">
              Усі контакти
            </Link>
          </div>
        </div>
      </div>

      <div className="container relative mt-12 flex min-w-0 justify-between gap-8 border-t border-line py-7 text-xs max-[767px]:flex-col max-[767px]:gap-2">
        <p className="m-0">© 2026 UWMA. Усі права захищено.</p>
        <p className="m-0">uwma.com.ua</p>
      </div>
    </footer>
  );
}
