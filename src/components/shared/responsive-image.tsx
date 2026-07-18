'use client';

import Image from 'next/image';
import { useState } from 'react';

import { media, type SiteImage } from '@/data/media';

type ResponsiveImageProps = {
  image: SiteImage;
  sizes: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
  decorative?: boolean;
};

export function ResponsiveImage({
  image,
  sizes,
  className = '',
  imageClassName = '',
  eager = false,
  decorative = false,
}: ResponsiveImageProps) {
  const [source, setSource] = useState(image.src);
  const [loaded, setLoaded] = useState(false);
  const isDecorative = decorative || image.alt === '';

  return (
    <figure
      className={`relative m-0 overflow-hidden bg-[linear-gradient(135deg,#edf8e9,#eaf2ff)] ${className}`}
      aria-hidden={isDecorative || undefined}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-[linear-gradient(105deg,transparent_20%,rgba(255,255,255,.78)_45%,transparent_70%)] bg-[length:220%_100%] transition-opacity duration-300 ${
          loaded ? 'opacity-0' : 'animate-pulse opacity-100'
        }`}
      />
      <Image
        src={source}
        alt={
          isDecorative ? '' : source === media.ecoInfinity.src ? media.ecoInfinity.alt : image.alt
        }
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        quality={82}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (source !== media.ecoInfinity.src) {
            setLoaded(false);
            setSource(media.ecoInfinity.src);
          }
        }}
        style={{ objectPosition: image.objectPosition ?? 'center' }}
        className={`object-cover transition-[opacity,transform] duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imageClassName}`}
      />
    </figure>
  );
}

export function HeroVisual({
  image,
  eager = false,
  className = '',
}: {
  image: SiteImage;
  eager?: boolean;
  className?: string;
}) {
  return (
    <ResponsiveImage
      image={image}
      sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1200px) 44vw, 560px"
      eager={eager}
      className={`aspect-[4/3] rounded-[1.4rem] shadow-[0_24px_55px_rgba(22,53,89,.14)] ${className}`}
    />
  );
}

export function MediaBlock({
  image,
  className = '',
  ratio = 'wide',
}: {
  image: SiteImage;
  className?: string;
  ratio?: 'wide' | 'landscape' | 'square';
}) {
  const ratios = {
    wide: 'aspect-[16/7]',
    landscape: 'aspect-video',
    square: 'aspect-square',
  };

  return (
    <ResponsiveImage
      image={image}
      sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1400px) calc(100vw - 4rem), 1280px"
      className={`${ratios[ratio]} rounded-2xl border border-white/70 shadow-card ${className}`}
    />
  );
}

export function CardImage({ image, className = '' }: { image: SiteImage; className?: string }) {
  return (
    <ResponsiveImage
      image={image}
      sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1080px) 50vw, 33vw"
      className={`aspect-video ${className}`}
      imageClassName="transition-transform duration-500 group-hover:scale-[1.035]"
    />
  );
}
