import Link from 'next/link';

import { strategicDirections } from '@/data/site-content';

function MarqueeItems({ decorative = false }: { decorative?: boolean }) {
  return strategicDirections.map((item) => (
    <Link
      key={item.title}
      href={item.href ?? '/directions'}
      className="marquee-item"
      tabIndex={decorative ? -1 : undefined}
      aria-hidden={decorative || undefined}
    >
      <span aria-hidden="true" />
      {item.title}
    </Link>
  ));
}

export function ActivityMarquee() {
  return (
    <section className="activity-marquee-section">
      <div className="container-wide">
        <aside className="activity-marquee" aria-label="Стратегічні напрями UWMA">
          <div className="marquee-track">
            <div className="marquee-group">
              <MarqueeItems />
            </div>
            <div className="marquee-group" aria-hidden="true">
              <MarqueeItems decorative />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
