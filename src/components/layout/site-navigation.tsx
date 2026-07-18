'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { CloseIcon, MenuIcon } from '@/components/ui/icons';
import { primaryNavigation } from '@/data/navigation';

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const subscribeToClient = () => () => {};

export function SiteNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeToClient,
    () => true,
    () => false,
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      setIsOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const previousStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsidePointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuPanelRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    document.addEventListener('pointerdown', handleOutsidePointer);

    return () => {
      document.body.style.overflow = previousStyles.overflow;
      document.body.style.position = previousStyles.position;
      document.body.style.top = previousStyles.top;
      document.body.style.left = previousStyles.left;
      document.body.style.right = previousStyles.right;
      document.body.style.width = previousStyles.width;
      window.scrollTo({ top: scrollY, behavior: 'auto' });
      window.removeEventListener('keydown', handleEscape);
      document.removeEventListener('pointerdown', handleOutsidePointer);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const mobileMenu = (
    <>
      <button
        type="button"
        aria-label="Закрити мобільне меню"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-[#101b34]/35 backdrop-blur-[2px] transition-opacity duration-300 min-[1181px]:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        id="primary-navigation"
        ref={menuPanelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Мобільна навігація"
        aria-hidden={!isOpen}
        className={`fixed top-[var(--site-header-height)] right-0 z-[80] h-[calc(100dvh_-_var(--site-header-height))] w-[min(92vw,430px)] max-w-full overflow-x-clip overflow-y-auto overscroll-contain border-l border-line bg-white p-6 shadow-[-18px_24px_45px_rgba(22,53,89,.16)] transition-[transform,visibility] duration-300 min-[1181px]:hidden max-[390px]:p-4 ${
          isOpen ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <nav aria-label="Основна навігація">
          <ul className="m-0 block list-none p-0">
            {primaryNavigation.map((item, index) => {
              const active = isActivePath(pathname, item.href);

              return (
                <li
                  key={item.href}
                  style={{ '--nav-index': index } as React.CSSProperties}
                  className={`border-b border-line transition-[opacity,transform] duration-300 ${
                    isOpen
                      ? 'translate-x-0 opacity-100 [transition-delay:calc(var(--nav-index)*45ms+80ms)]'
                      : 'translate-x-4 opacity-0'
                  }`}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`block min-h-12 px-1 py-4 text-base font-semibold [overflow-wrap:anywhere] no-underline transition-colors ${
                      active ? 'text-blue' : 'text-ink hover:text-blue'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid min-w-0 grid-cols-2 gap-3 max-[360px]:grid-cols-1">
            <Link
              href="/documents"
              onClick={closeMenu}
              className="grid min-h-12 place-items-center rounded-lg border border-line px-4 py-3 text-center text-sm font-semibold text-ink no-underline"
            >
              Документи
            </Link>
            <Link
              href="/contact"
              onClick={closeMenu}
              className="grid min-h-12 place-items-center rounded-lg border border-line px-4 py-3 text-center text-sm font-semibold text-ink no-underline"
            >
              Контакти
            </Link>
            <Link
              href="/join"
              onClick={closeMenu}
              className="col-span-2 grid min-h-12 place-items-center rounded-lg bg-green px-4 py-3 text-center text-sm font-bold text-white no-underline max-[360px]:col-span-1"
            >
              Вступити до асоціації
            </Link>
          </div>
        </nav>
      </div>
    </>
  );

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
        onClick={() => setIsOpen((current) => !current)}
        className="relative z-[75] ml-auto hidden min-h-11 items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm font-bold text-blue shadow-sm max-[1180px]:flex max-[360px]:px-2.5"
      >
        <span className="max-[360px]:sr-only">Меню</span>
        <span className="relative size-6" aria-hidden="true">
          <MenuIcon
            className={`absolute inset-0 size-6 transition-[opacity,transform] duration-300 ${
              isOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <CloseIcon
            className={`absolute inset-0 size-6 transition-[opacity,transform] duration-300 ${
              isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
            }`}
          />
        </span>
      </button>

      <nav
        id="desktop-primary-navigation"
        aria-label="Основна навігація"
        className="z-40 max-[1180px]:hidden"
      >
        <ul className="flex items-center gap-5 p-0">
          {primaryNavigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative block py-3 text-[0.82rem] font-semibold whitespace-nowrap no-underline transition-colors after:absolute after:right-0 after:bottom-1 after:left-0 after:h-0.5 after:origin-center after:rounded-full after:bg-blue after:transition-transform ${
                    active
                      ? 'text-blue after:scale-x-100'
                      : 'text-ink after:scale-x-0 hover:text-blue hover:after:scale-x-100'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {mounted && createPortal(mobileMenu, document.body)}
    </>
  );
}
