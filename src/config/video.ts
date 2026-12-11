/**
 * Source video and composition constants.
 * Source: public/footage/CCF_Version1.mp4 (originally "អគ្គនាយកដ្ឋានកបប.mp4", received 2026-12-11) —
 * H.264 1920×1080, 25 fps, yuv420p, AAC, 855.12 s (≈ 64 Mbit/s, 6.8 GB).
 */
export const SOURCE_VIDEO = "footage/CCF_Version1.mp4"; // resolved with staticFile() from /public

export const FPS = 25;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SOURCE_DURATION_SEC = 855.12;
export const DURATION_IN_FRAMES = Math.round(SOURCE_DURATION_SEC * FPS); // 21378

/** ≈ −1 dB on the original mix. Check the source peak before the final render. */
export const DEFAULT_VOLUME = 0.89;

/** Footage shown before and after each scene in the review compositions (Scenes folder). */
export const PREVIEW_PAD_FRAMES = 3 * FPS;

/**
 * MOC logo with light sweep, shown on every scene card (top-right, where the footage watermark sits).
 * logo-sweep-loop.webm is shared with the other department projects: a 200×176 crop of
 * "Header Logo Light Sweep.mov" (x 1656, y 44), one seamless 250-frame loop, lossless VP9 with alpha
 * (Chrome / Remotion Studio cannot play ProRes .mov).
 * Check that x / y match this footage's watermark before using it.
 */
export const LOGO_SWEEP = {
  src: "footage/logo-sweep-loop.webm",
  x: 1656,
  y: 44,
  width: 200,
  height: 176,
  loopFrames: 250,
  /** rows 0–115 of the crop = the round emblem only (the white Khmer/English text sits below) */
  emblemHeight: 115,
} as const;
