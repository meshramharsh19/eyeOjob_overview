/**
 * DEMO VIDEO CONFIGURATION
 *
 * Every entry currently points at a PLACEHOLDER clip generated for layout and
 * player testing. To ship a real recording:
 *   1. Export an H.264 MP4 (1080p, ~4–6 Mbps) and optionally a WebM/AV1 version.
 *   2. Put files in /public/media/videos/ and posters in /public/media/posters/.
 *   3. Update `sources`, `poster`, `duration` and set `isPlaceholder: false`.
 * Poster images: 1280×720 WebP + AVIF (16:9).
 */

export interface DemoVideo {
  id: string;
  title: string;
  description: string;
  /** Shown on the card, e.g. "3:20". Planned length for placeholders. */
  duration: string;
  poster: { avif: string; webp: string };
  sources: { src: string; type: string }[];
  isPlaceholder: boolean;
  featured?: boolean;
}

const poster = (name: string) => ({
  avif: `/media/posters/${name}.avif`,
  webp: `/media/posters/${name}.webp`,
});

export const DEMO_VIDEOS: DemoVideo[] = [
  {
    id: 'walkthrough',
    title: 'The complete EyeOJob walkthrough',
    description: 'From connecting Gmail to reading your dashboard — the whole product in one sitting.',
    duration: '4:30',
    poster: poster('walkthrough'),
    sources: [{ src: '/media/videos/placeholder-walkthrough.mp4', type: 'video/mp4' }],
    isPlaceholder: true,
    featured: true,
  },
  {
    id: 'connect-gmail',
    title: 'Connect your Gmail',
    description: 'The Google consent screen, step by step, and what happens right after.',
    duration: '1:10',
    poster: poster('connect-gmail'),
    sources: [{ src: '/media/videos/placeholder-connect-gmail.mp4', type: 'video/mp4' }],
    isPlaceholder: true,
  },
  {
    id: 'email-detection',
    title: 'How email detection works',
    description: 'Watch a recruiter email become an application record.',
    duration: '1:45',
    poster: poster('email-detection'),
    sources: [{ src: '/media/videos/placeholder-email-detection.mp4', type: 'video/mp4' }],
    isPlaceholder: true,
  },
  {
    id: 'manage-applications',
    title: 'Manage your applications',
    description: 'Work through your application table and keep every record current.',
    duration: '1:30',
    poster: poster('manage-applications'),
    sources: [{ src: '/media/videos/placeholder-manage-applications.mp4', type: 'video/mp4' }],
    isPlaceholder: true,
  },
  {
    id: 'dashboard',
    title: 'Understand your dashboard',
    description: 'What each number means and how to read your progress.',
    duration: '1:20',
    poster: poster('dashboard'),
    sources: [{ src: '/media/videos/placeholder-dashboard.mp4', type: 'video/mp4' }],
    isPlaceholder: true,
  },
];
