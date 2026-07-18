import { ArrowRight, Menu, X, type LucideProps } from 'lucide-react';

type IconProps = LucideProps;

export function ArrowIcon({ className }: IconProps) {
  return <ArrowRight aria-hidden="true" className={className} strokeWidth={2} />;
}

export function MenuIcon({ className }: IconProps) {
  return <Menu aria-hidden="true" className={className} strokeWidth={2} />;
}

export function CloseIcon({ className }: IconProps) {
  return <X aria-hidden="true" className={className} strokeWidth={2} />;
}
