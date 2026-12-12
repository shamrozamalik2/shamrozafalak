'use client';

import type { Project } from '../data/portfolio';

/**
 * Project preview: a real screenshot on a soft, theme-aware grid backdrop.
 * Tall or transparent shots (phones, device mockups) are shown whole ("contain");
 * everything else fills the frame.
 */
export default function ProjectVisual({
  p,
  src,
  alt = '',
  fit,
}: {
  p: Pick<Project, 'id' | 'image' | 'imageFit' | 'imagePosition'>;
  src?: string;
  alt?: string;
  /** Force a fit; by default the project's own `imageFit` decides. */
  fit?: 'cover' | 'contain';
}) {
  const contain = (fit ?? (src ? 'cover' : p.imageFit)) === 'contain';
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <defs>
          <pattern id={`grid-${p.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--line)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${p.id})`} />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src ?? p.image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`project-shot absolute inset-0 h-full w-full ${contain ? 'object-contain p-[4%]' : 'object-cover object-top'}`}
        style={!src && !contain && p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
      />
    </div>
  );
}
