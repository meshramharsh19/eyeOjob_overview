import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { SectionIntro } from '../../components/common/SectionIntro';
import { Poster } from '../../components/video/Poster';
import { DEMO_VIDEOS, type DemoVideo } from '../../config/videos';
import { useScene } from '../../hooks/useScene';
import { galleryScene } from './gallery.anim';

// The player is only downloaded when someone opens a video.
const VideoModal = lazy(() => import('../../components/video/VideoModal'));

export function DemoGallery() {
  const root = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<DemoVideo | null>(null);
  useScene(root, galleryScene);

  const featured = DEMO_VIDEOS.find((v) => v.featured) ?? DEMO_VIDEOS[0];
  const tutorials = DEMO_VIDEOS.filter((v) => v.id !== featured.id);

  const open = (video: DemoVideo, el: HTMLButtonElement) => {
    opener.current = el;
    setActive(video);
  };
  const close = useCallback(() => {
    setActive(null);
    requestAnimationFrame(() => opener.current?.focus());
  }, []);

  return (
    <section ref={root} id="demos" aria-labelledby="demos-title" className="bg-paper py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionIntro id="demos-title" title={<>Don’t just read about EyeOJob. See it in action.</>}>
            Short recordings of the real application — one full walkthrough, and four focused tutorials.
          </SectionIntro>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Featured */}
          <button
            type="button"
            data-gallery-featured
            onClick={(e) => open(featured, e.currentTarget)}
            className="group relative block self-start overflow-hidden rounded-[20px] bg-night text-left shadow-[var(--shadow-frame)] ring-1 ring-black/5 lg:col-span-7"
            aria-label={`Play video: ${featured.title}, ${featured.duration}`}
          >
            <div className="relative aspect-video overflow-hidden">
              <Poster
                video={featured}
                sizes="(min-width: 1024px) 720px, 100vw"
                priority={false}
                className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-film)] group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 hidden bg-gradient-to-t from-[#060a14]/85 via-[#060a14]/10 to-transparent sm:block" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-medium text-ink backdrop-blur sm:left-5 sm:top-5">
                {featured.duration}
              </span>
              <span className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform duration-300 group-hover:scale-110 sm:bottom-5 sm:right-5 sm:h-16 sm:w-16">
                <Play size={22} fill="currentColor" className="translate-x-[1px]" />
              </span>
            </div>
            {/* Caption: below the poster on phones, over it from sm up */}
            <div className="p-5 text-white sm:absolute sm:bottom-5 sm:left-5 sm:right-24 sm:p-0">
              <p className="font-display text-[1.25rem] font-bold leading-tight tracking-[-0.03em] sm:text-[1.75rem]">
                {featured.title}
              </p>
              <p className="mt-1.5 max-w-[30rem] text-[0.95rem] text-white/75">{featured.description}</p>
            </div>
          </button>

          {/* Playlist */}
          <ol className="flex flex-col gap-2 lg:col-span-5" aria-label="Tutorials">
            {tutorials.map((v) => (
              <li key={v.id} data-gallery-item>
                <button
                  type="button"
                  onClick={(e) => open(v, e.currentTarget)}
                  className="group flex w-full items-center gap-4 rounded-[14px] p-2 text-left transition-colors hover:bg-white focus-visible:bg-white sm:gap-5 sm:p-2.5"
                  aria-label={`Play video: ${v.title}, ${v.duration}`}
                >
                  <span className="relative block aspect-video w-[132px] shrink-0 overflow-hidden rounded-[10px] bg-night ring-1 ring-black/5 sm:w-[176px]">
                    <Poster
                      video={v}
                      sizes="176px"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-[#060a14]/75 px-1.5 py-0.5 text-[11px] font-medium text-white">
                      {v.duration}
                    </span>
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink">
                        <Play size={14} fill="currentColor" className="translate-x-[1px]" />
                      </span>
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.02em] text-ink">
                      {v.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[0.9rem] leading-snug text-muted">{v.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {active && (
        <Suspense fallback={null}>
          <VideoModal video={active} onClose={close} />
        </Suspense>
      )}
    </section>
  );
}
