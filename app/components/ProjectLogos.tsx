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

  return <Image src={src} alt="" width={48} height={48} className={className} aria-hidden />;
}
