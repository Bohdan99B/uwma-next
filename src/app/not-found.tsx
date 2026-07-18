import Link from 'next/link';

import { HighlightedText } from '@/components/ui/highlighted-text';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container max-w-3xl text-center">
        <p className="eyebrow">404</p>
        <h1>
          <HighlightedText text="Сторінку не знайдено" variant="marker" />
        </h1>
        <p>Можливо, адресу було змінено або сторінка більше не існує.</p>
        <Link
          href="/"
          className="inline-flex min-h-[52px] items-center rounded-[9px] bg-green px-6 py-3 font-bold text-white no-underline hover:bg-green-dark"
        >
          Повернутися на головну
        </Link>
      </div>
    </section>
  );
}
