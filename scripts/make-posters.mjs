/**
 * One-off: grab a representative still from each reel and save it as that
 * video's poster.
 *
 * Without a poster a reel is a black rectangle until the first frame decodes —
 * and it stays black permanently for anyone whose browser refuses autoplay
 * (low power mode, data saver, OS-level reduced motion). The poster is what
 * makes the grid read as a printed contact sheet either way, and it is what
 * the reels lazily fall back to before they are scrolled into view.
 *
 * Re-run with: FFMPEG=/path/to/ffmpeg node scripts/make-posters.mjs
 */
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

const FFMPEG = process.env.FFMPEG ?? "ffmpeg";
const REELS = ["reel-1", "reel-2", "reel-3", "reel-4"];
const SEEK = "00:00:01.200";

for (const name of REELS) {
  const out = `public/assets/reels/${name}-poster.webp`;
  execFileSync(
    FFMPEG,
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-ss",
      SEEK,
      "-i",
      `public/assets/reels/${name}.mp4`,
      "-frames:v",
      "1",
      // Half resolution: the poster only has to hold the frame until the video
      // paints over it, so full 1080x1920 stills would be pure waste.
      "-vf",
      "scale=540:-2",
      "-c:v",
      "libwebp",
      "-quality",
      "72",
      out,
    ],
    { stdio: "inherit" },
  );
  console.log(`[poster] ${out} (${(statSync(out).size / 1024).toFixed(0)} KB)`);
}
