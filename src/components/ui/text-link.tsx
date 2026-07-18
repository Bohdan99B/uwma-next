import Link from 'next/link';

import { ArrowIcon } from '@/components/ui/icons';

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  inverted?: boolean;
};

export function TextLink({ href, children, inverted = false }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`motion-link inline-flex min-h-11 min-w-0 max-w-full items-center gap-2 text-sm font-semibold [overflow-wrap:anywhere] no-underline transition-colors ${
        inverted ? 'text-white hover:text-blue-soft' : 'text-blue hover:text-green-dark'
      }`}
    >
      {children}
      <ArrowIcon className="size-4 shrink-0" />
    </Link>
  );
}
