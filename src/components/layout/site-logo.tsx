import Image from 'next/image';
import Link from 'next/link';

export function SiteLogo({ inverted = false }: { inverted?: boolean }) {
  if (inverted) {
    return (
      <Link href="/" aria-label="Головна сторінка UWMA" className="inline-block">
        <Image
          src="/logos/uwma-logo.svg"
          alt="UWMA — Ukrainian Waste Management Association"
          width={250}
          height={54}
          className="h-12 w-auto"
        />
      </Link>
    );
  }

  return (
    <Link href="/" aria-label="Головна сторінка UWMA" className="block shrink-0">
      <Image
        src="/logos/uwma-logo.svg"
        alt="UWMA — Ukrainian Waste Management Association"
        width={250}
        height={54}
        className="h-[48px] w-auto max-[480px]:h-10 max-[360px]:h-8"
      />
    </Link>
  );
}
