/**
 * Modular hero turntable frame manifest.
 *
 * The canvas engine automatically detects whether full 360° rear/side frames
 * are present (`mode: 'full360'`) or uses the seamless studio portrait arc
 * (`mode: 'studioArc'`: 0° front -> +45° 3/4 -> 0° -> -45° 3/4 -> 0° front).
 *
 * To upgrade to full frame-by-frame rear rotation later, drop the matching
 * 864×1152 WebP portraits into `/public/hero/` and uncomment their entries below.
 */

export interface HeroFrameEntry {
  angle: number
  src: string
  label: string
}

export const HERO_FRAME_MANIFEST: HeroFrameEntry[] = [
  { angle: 0, src: '/hero/frame_000.webp', label: 'front' },
  { angle: 45, src: '/hero/frame_045.webp', label: 'front-right' },
  // { angle: 90, src: '/hero/frame_090.webp', label: 'right-profile' },
  // { angle: 135, src: '/hero/frame_135.webp', label: 'rear-right' },
  // { angle: 180, src: '/hero/frame_180.webp', label: 'back' },
  // { angle: 225, src: '/hero/frame_225.webp', label: 'rear-left' },
  // { angle: 270, src: '/hero/frame_270.webp', label: 'left-profile' },
  { angle: 315, src: '/hero/frame_315.webp', label: 'front-left' },
]

export const HERO_HAS_FULL_360 = HERO_FRAME_MANIFEST.some((f) => f.angle === 180)
