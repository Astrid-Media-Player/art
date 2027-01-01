// Run from any directory. See marketing/README.md for capture and export instructions.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const temp = mkdtempSync(tmpdir() + "/astrid-export-");
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const read = (file) => readFileSync(file, "utf8");
const run = (tool, ...args) => execFileSync(tool, args, { stdio: "pipe" });
const data = (type, bytes) => "data:" + type + ";base64," + bytes.toString("base64");
const font = data("font/woff2", readFileSync("sources/fonts/nunito-latin.woff2"));
const tide = read("sources/astrid-tide.svg").trim();
const credit = ["Big Buck Bunny © 2008 Blender Foundation", "www.bigbuckbunny.org · CC BY 3.0"];
const masters = process.env.MASTERS;
const select = process.argv.slice(2);
const captures = {
  home: [1920, 752],
  "film-detail": [1010, 530],
  "show-detail": [1395, 632],
  "episode-detail": [1053, 477],
  listening: [1480, 820],
  // Crop the connection form above the built-in swipes. The detail link retains the full window.
  connect: [840, 465],
  playback: [1920, 1050],
  television: [360, 115],
  audiobooks: [1070, 765],
  collections: [1090, 796],
  appearance: [1220, 860],
  subtitles: [1220, 860],
  preferences: [1220, 860],
};
// Each layout specifies its own canvas, wordmark, baseline, wave height and capture.
const tagline = "Your Silo library on Mac.";
const layouts = [
  ["banners/banner", 1920, 480, tagline, [115, 112, 461], [121, 300, 39], 134, "home", [710, 42, 1171]],
  ["social/social", 1280, 640, tagline, [77, 196, 346], [81, 343, 31], 173, "home", [486, 96, 973]],
  ["social/open-graph", 1200, 630, tagline, [65, 197, 336], [70, 340, 30], 161, "home", [453, 111, 895]],
  ["compact/link", 640, 320, "", [34, 102, 180], null, 92, "home", [246, 48, 508]],
  [
    "features/features",
    1920,
    900,
    tagline,
    [104, 296, 510],
    [110, 506, 46],
    216,
    "playback",
    [706, 107, 1170],
  ],
];
const gallery = [
  ["library", "Home", "home"],
  ["playback", "Films", "playback"],
  ["television", "Television", "television"],
  ["audiobooks", "Audiobooks", "audiobooks"],
  ["collections", "Collections", "collections"],
  ["subtitles", "Subtitles", "subtitles"],
  ["appearance", "Appearance", "appearance"],
  ["preferences", "Playback settings", "preferences"],
];
for (const [name, label, source] of gallery) {
  const folder = ["library", "playback"].includes(name) ? "screenshots" : "features";
  const [w, h] = captures[source];
  const width = Math.min(1130, Math.round((815 * w) / h));
  const height = 1080;
  layouts.push([
    folder + "/" + name,
    1920,
    height,
    label,
    [110, height / 2 - 170, 450],
    [118, height / 2 + 55, name === "preferences" ? 57 : 72],
    240,
    source,
    [1290 - width / 2, Math.round((height - (width * h) / w) / 2) - 40, width],
  ]);
}

// Keep the app large in paired README cards. Listening and connection span both columns.
const showcase = [
  ["film-detail", "Films"],
  ["playback", "Playback"],
  ["show-detail", "TV shows"],
  ["episode-detail", "Episodes"],
  ["listening", "Audiobooks"],
  ["connect", "Connect to Silo"],
];
for (const [source, label] of showcase) {
  const path = "gallery/" + source;
  if (source === "listening" || source === "connect") {
    layouts.push([
      path,
      1920,
      800,
      label,
      [100, 235, 412],
      [107, 435, source === "connect" ? 62 : 75],
      164,
      source,
      [610, 48, 1220],
    ]);
    continue;
  }
  const [width, height] = captures[source];
  const y = Math.round(420 - (1080 * height) / (2 * width));
  layouts.push([path, 1200, 820, label, [60, 35, 207], [1140, 82, 52], 114, source, [60, y, 1080]]);
}

function composition(layout, theme) {
  const [name, w, h, label, [lx, ly, lw], baseline, wave, source, [x, y, width]] = layout;
  const dark = theme === "dark";
  const paper = dark ? "#0d111c" : "#f4f3ef";
  const ink = dark ? "#e7e7ea" : "#181511";
  const variant = dark ? "white" : "dark";
  const logo = read(`../logo (${variant})/astrid-logo-${variant}.svg`)
    .replace(/[ \t]+$/gm, "")
    .replace(
      /^[\s\S]*?<svg /,
      `<svg x="${lx}" y="${ly}" width="${lw}" height="${(lw * 316.482) / 1224.536}" `,
    )
    .replace(/^[ \t]*<title>.*?<\/title>/m, "");
  const file = "sources/captures/" + source + ".webp";
  const form = source === "connect";
  const image = form
    ? data("image/png", run("magick", file, "-crop", "840x465+540+210", "+repage", "png:-"))
    : name === "banners/banner"
      ? data(
          "image/jpeg",
          run("magick", file, "-resize", "1400x", "-sampling-factor", "4:4:4", "-quality", "92", "jpg:-"),
        )
      : data("image/webp", readFileSync(file));
  const height = (width * captures[source][1]) / captures[source][0];
  const card = name.startsWith("gallery/");
  const align = card && w === 1200 ? "end" : "start";
  const text = ([left, top, size], value) =>
    `<text text-anchor="${align}" x="${left}" y="${top}" font-size="${size}" letter-spacing="${-size * 0.025}">${value}</text>`;
  const standalone = name.startsWith("social/") || name === "features/features";
  const size = Math.round(w * 0.012);
  const credits = credit.map((line, i) => text([lx, h - wave - (2 - i) * size * 1.4, size], line)).join("");
  const radius = source === "television" ? 40 : Math.round(w * 0.012);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>Astrid · ${label || "Home"}</title>
<style>@font-face{font-family:Nunito;src:url(${font});font-weight:400 700}text{font-family:Nunito,sans-serif;font-weight:650;fill:${ink}}</style>
<defs><clipPath id="window"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath></defs>
<rect width="100%" height="100%" fill="${paper}"/>
${tide.replace("<svg ", `<svg y="${h - wave}" width="${w}" height="${wave}" `)}
${logo}
${baseline ? text(baseline, label) : ""}
${standalone ? credits : ""}
<g style="filter:drop-shadow(0 ${w * 0.009}px ${w * 0.013}px #0004)">
<image href="${image}" x="${x}" y="${y}" width="${width}" height="${height}" clip-path="url(#window)"/>
</g>
${card ? `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="none" stroke="${ink}" stroke-opacity=".22" stroke-width="2"/>` : ""}
</svg>`;
}

try {
  let rendered = 0;
  for (const layout of layouts) {
    const [path, w, h] = layout;
    if (select.length && !select.includes(path) && !select.includes(path.split("/")[0])) continue;
    mkdirSync(path.split("/")[0], { recursive: true });
    rendered++;
    for (const theme of ["light", "dark"]) {
      const base = path + "-" + theme;
      const svg = composition(layout, theme);
      if (masters) {
        mkdirSync(masters + "/" + path.split("/")[0], { recursive: true });
        writeFileSync(masters + "/" + base + ".svg", svg + "\n");
      }
      if (path === "banners/banner") writeFileSync(base + ".svg", svg + "\n");
      writeFileSync(temp + "/art.svg", svg);
      run(
        chrome,
        "--headless",
        "--no-first-run",
        "--disable-background-networking",
        "--user-data-dir=" + temp + "/chrome",
        "--hide-scrollbars",
        "--force-color-profile=srgb",
        "--virtual-time-budget=1500",
        `--window-size=${w},${h}`,
        "--screenshot=" + temp + "/art.png",
        pathToFileURL(temp + "/art.svg").href,
      );
      if (run("magick", "identify", "-format", "%wx%h", temp + "/art.png").toString() !== w + "x" + h)
        throw new Error("Unexpected render size for " + base);
      run("magick", temp + "/art.png", "-strip", temp + "/clean.png");
      if (!path.startsWith("gallery/") && (!path.startsWith("features/") || path === "features/features"))
        writeFileSync(base + ".png", readFileSync(temp + "/clean.png"));
      run(
        "cwebp",
        "-quiet",
        "-q",
        "92",
        "-sharp_yuv",
        "-m",
        "6",
        temp + "/clean.png",
        "-o",
        base + ".webp",
      );
    }
  }
  if (!rendered) throw new Error("No matching layouts");
  const rows = [];
  for (const [path] of layouts) {
    const pair = [path + "-light.webp", path + "-dark.webp"];
    const row = temp + "/" + rows.length + ".png";
    run("magick", ...pair, "-resize", "520x", "-bordercolor", "#ffffff", "-border", "5", "+append", row);
    rows.push(row);
  }
  run("magick", ...rows, "-append", "-strip", "-quality", "92", "contact-sheet.webp");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
