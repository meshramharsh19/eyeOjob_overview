import { useState } from 'react';
import type { DemoVideo } from '../../config/videos';
import { LogoMark } from '../common/Logo';

interface PosterProps {
  video: DemoVideo;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Responsive poster with AVIF → WebP fallback and a static fallback if both fail. */
export function Poster({ video, sizes, className = '', priority = false }: PosterProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`grid place-items-center bg-night ${className}`} aria-hidden="true">
        <LogoMark tone="white" className="h-10 w-10 opacity-70" />
      </div>
    );
  }

  return (
    <picture>
      <source type="image/avif" srcSet={video.poster.avif} sizes={sizes} />
      <source type="image/webp" srcSet={video.poster.webp} sizes={sizes} />
      <img
        src={video.poster.webp}
        alt=""
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
