'use client';

import { createPortal } from 'react-dom';
import type { CSSProperties, ReactNode } from 'react';

export interface LaunchRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface Props {
  children: ReactNode;
  /** Flying mark that starts at `rect`; omitted for a centred, appearing mark. */
  rect?: LaunchRect;
  phase?: 'in' | 'out';
}

export default function LaunchOverlay({ children, rect, phase = 'in' }: Props) {
  if (typeof document === 'undefined') return null;

  const style = rect
    ? ({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        '--dx': `${window.innerWidth / 2 - (rect.left + rect.width / 2)}px`,
        '--dy': `${window.innerHeight / 2 - (rect.top + rect.height / 2)}px`,
      } as CSSProperties)
    : undefined;

  return createPortal(
    <div className="launch" data-phase={phase} aria-hidden="true">
      <div className="launch-fill" />
      <div
        className={rect ? 'launch-mark launch-mark-fly' : 'launch-mark launch-mark-center'}
        style={style}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}
