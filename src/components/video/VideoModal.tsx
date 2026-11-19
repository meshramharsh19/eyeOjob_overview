import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Maximize, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { DemoVideo } from '../../config/videos';
import { track } from '../../lib/analytics';
import { gsap } from '../../animations/gsap';

interface VideoModalProps {
  video: DemoVideo;
  onClose: () => void;
}

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

/**
 * Accessible video dialog with custom controls.
 * Native <video controls> keep keyboard focus inside the browser's own shadow UI,
 * where the page can't trap focus or hear Escape — so the controls are our own:
 * play/pause, seek, mute, fullscreen, all reachable by keyboard.
 *
 * - Focus moves into the dialog, is trapped, and returns to the opener on close.
 * - Escape or a backdrop click closes it. Space / K toggles playback, ← → seek 5s.
 * - The rest of the page is made inert while the dialog is open.
 * - Playback starts only because the visitor asked for it.
 */
export default function VideoModal({ video, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  const titleId = `video-title-${video.id}`;

  // Entrance motion (skipped for reduced motion).
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out' },
      );
    });
    return () => ctx.revert();
  }, []);

  // Scroll lock, background inert, initial focus, start playback, Escape.
  useEffect(() => {
    const appRoot = document.getElementById('root');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    appRoot?.setAttribute('inert', '');
    closeRef.current?.focus();
    videoRef.current?.play().catch(() => {
      /* Playback blocked by the browser; the play button stays available. */
    });
    const onEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      appRoot?.removeAttribute('inert');
      window.removeEventListener('keydown', onEsc);
    };
  }, [onClose]);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  }, []);

  const seekBy = (delta: number) => {
    const v = videoRef.current;
    if (v) v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + delta));
  };

  const fullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    else el.requestFullscreen?.().catch(() => undefined);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const tag = (document.activeElement as HTMLElement | null)?.tagName;
    const inControl = tag === 'BUTTON' || tag === 'INPUT';
    if ((e.key === ' ' || e.key === 'k') && !inControl) {
      e.preventDefault();
      toggle();
      return;
    }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && tag !== 'INPUT') {
      e.preventDefault();
      seekBy(e.key === 'ArrowRight' ? 5 : -5);
      return;
    }
    if (e.key === 'Tab' && dialogRef.current) {
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const ctrl =
    'grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-white';

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    >
      <div ref={backdropRef} className="absolute inset-0 bg-[#060a14]/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div ref={panelRef} className="relative w-full max-w-[1100px]">
        <div className="mb-3 flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <h3 id={titleId} className="truncate font-display text-lg font-bold tracking-[-0.03em] sm:text-xl">
              {video.title}
            </h3>
            {video.isPlaceholder && (
              <p className="text-[13px] text-white/60">Placeholder clip — the full recording is on its way.</p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
            aria-label="Close video"
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-[16px] bg-black shadow-2xl ring-1 ring-white/10">
          {error ? (
            <div className="grid aspect-video place-items-center bg-night px-6 text-center text-white/80">
              <p>
                This video couldn’t be loaded right now.
                <br />
                Check your connection and try again.
              </p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                className="block aspect-video w-full cursor-pointer bg-black"
                playsInline
                preload="metadata"
                poster={video.poster.webp}
                aria-label={video.title}
                onClick={toggle}
                onPlay={() => {
                  setPlaying(true);
                  if (!started.current) {
                    started.current = true;
                    track('demo_video_start', { video: video.id });
                  }
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => {
                  setPlaying(false);
                  track('demo_video_complete', { video: video.id });
                }}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                onError={() => setError(true)}
              >
                {video.sources.map((s) => (
                  <source key={s.src} src={s.src} type={s.type} onError={() => setError(true)} />
                ))}
              </video>

              {!playing && time === 0 && (
                <button
                  type="button"
                  onClick={toggle}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl transition-transform hover:scale-105"
                >
                  <Play size={24} className="translate-x-[1px]" fill="currentColor" />
                </button>
              )}

              {/* Control bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2.5 pt-8 sm:gap-3 sm:px-4">
                <button type="button" className={ctrl} onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
                  {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                </button>
                <span className="tabular w-[84px] shrink-0 text-[12.5px] text-white/85" aria-hidden="true">
                  {fmt(time)} / {fmt(duration)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={time}
                  onChange={(e) => {
                    const v = videoRef.current;
                    if (v) v.currentTime = Number(e.target.value);
                  }}
                  aria-label="Seek"
                  aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
                  className="h-1 min-w-0 flex-1 cursor-pointer accent-[#3B82F6]"
                />
                <button
                  type="button"
                  className={ctrl}
                  onClick={() => {
                    const v = videoRef.current;
                    if (v) v.muted = !v.muted;
                  }}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                >
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <button type="button" className={ctrl} onClick={fullscreen} aria-label="Full screen">
                  <Maximize size={17} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
