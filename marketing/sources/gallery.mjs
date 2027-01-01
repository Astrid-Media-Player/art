// Render lightweight README previews from the same lossless crops used for detail links.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("../", import.meta.url));
mkdirSync(cwd + "gallery", { recursive: true });
for (const name of [
  "playback",
  "show-detail",
  "episode-detail",
  "audiobooks",
  "subtitles",
  "connect",
  "sign-in",
]) {
  const width = name === "playback" ? 1600 : 960;
  execFileSync(
    "magick",
    [
      `sources/captures/${name}.webp`,
      "-resize",
      `${width}x>`,
      "-strip",
      "-quality",
      "92",
      "-define",
      "webp:method=6",
      "-define",
      "webp:use-sharp-yuv=true",
      `gallery/${name}.webp`,
    ],
    { cwd },
  );
}
