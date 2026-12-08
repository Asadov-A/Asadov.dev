'use client';

import Image from 'next/image';

export type ProjectLogoKind =
  | 'evazifa'
  | 'veyra'
  | 'lastlesson'
  | 'formo'
  | 'ishchi24'
  | 'dachago'
  | 'cortex';

interface ProjectLogoProps {
  kind: ProjectLogoKind;
  className?: string;
}

const RASTER_LOGOS: Record<ProjectLogoKind, string> = {
  evazifa: '/images/logos/evazifa-mark.png',
  veyra: '/images/logos/veyra-icon.png',
  lastlesson: '/images/logos/last-lesson-logo.svg',
  formo: '/images/logos/formo.png',
  ishchi24: '/images/logos/ishchi24.png',
  dachago: '/images/logos/dachago.png',
  cortex: '/images/logos/cortex.png',
};

export default function ProjectLogo({ kind, className }: ProjectLogoProps) {
  const src = RASTER_LOGOS[kind];

  if (kind === 'lastlesson') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" className={className} aria-hidden />
    );
  }

  // The marks render at 30px, so ask for 96px sources: the 48px versions were
  // re-encoded small enough to look like soft PNGs on high-density screens.
  return (
    <Image src={src} alt="" width={96} height={96} sizes="30px" quality={90} className={className} aria-hidden />
  );
}
