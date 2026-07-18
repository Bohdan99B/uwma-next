import Link from 'next/link';

import { SiteLogo } from '@/components/layout/site-logo';
import { SiteNavigation } from '@/components/layout/site-navigation';
import { HeaderFrame } from '@/components/motion/header-frame';
import { ButtonLink } from '@/components/ui/button-link';

export function SiteHeader() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-md bg-white px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Перейти до змісту
      </a>
      <HeaderFrame>
        <div className="container-wide relative flex min-h-[5.25rem] items-center gap-6 max-[360px]:gap-3">
          <SiteLogo />
          <SiteNavigation />
          <div className="ml-auto flex shrink-0 items-center gap-4 max-[1180px]:hidden">
            <Link
              href="/documents"
              className="text-sm font-semibold text-muted no-underline transition-colors hover:text-blue"
            >
              Документи
            </Link>
            <Link
              href="/contact"
              className="text-sm font-semibold text-muted no-underline transition-colors hover:text-blue"
            >
              Контакти
            </Link>
          </div>
          <ButtonLink href="/join" className="shrink-0 max-[680px]:hidden">
            Вступити
          </ButtonLink>
        </div>
      </HeaderFrame>
    </>
  );
}
