import Link from 'next/link';
import type { ReactNode } from 'react';

import { ArrowIcon } from '@/components/ui/icons';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'light';
  className?: string;
};

const variants = {
  primary:
    'border-green bg-[linear-gradient(135deg,#69b447,#4f9d3c)] text-white hover:border-green-dark hover:saturate-[1.08]',
  secondary: 'border-line bg-white text-ink hover:border-blue/30 hover:text-blue',
  light: 'border-white bg-white text-blue hover:border-blue-soft hover:bg-blue-soft',
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`motion-button inline-flex min-h-[52px] min-w-0 max-w-full items-center justify-center rounded-[9px] border px-[26px] py-2.5 text-center text-sm font-semibold [overflow-wrap:anywhere] no-underline shadow-[0_6px_18px_rgba(22,53,89,.04)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(22,53,89,.12)] ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowIcon className="ml-2 size-4 shrink-0" />
    </Link>
  );
}
