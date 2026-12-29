// Run with Node from any directory. See marketing/README.md.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const assets = "sources/";
const temp = mkdtempSync(tmpdir() + "/astrid-export-");
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const read = file => readFileSync(file, "utf8");
const url = file => pathToFileURL(file).href;
const run = (tool, ...args) => execFileSync(tool, args, { stdio: "pipe" });
const tide = read(assets + "astrid-tide.svg").trim();
const credit = "Big Buck Bunny © 2008 Blender Foundation · www.bigbuckbunny.org · CC BY 3.0";
const features = [
  ["DownloadSimple", "Offline downloads", "Movies, episodes and series"],
  ["Headphones", "Theme music", "On movie and show pages"],
  ["CalendarBlank", "Release calendar", "Upcoming movies and episodes"],
];
const sizes = { banner: [1920, 480], social: [1280, 640], library: [1920, 1080],
  playback: [1920, 1200], features: [1920, 900] };
const rows = [];
const folders = { banner: "banners", social: "social", library: "screenshots", playback: "screenshots", features: "features" };

function composition(name, dark) {
  const ink = dark ? "#f3ece4" : "#17120f";
  const paper = dark ? "#17120f" : "#f3ece4";
  const logo = dark ? "../logo (white)/astrid-logo-white.svg" : "../logo (dark)/astrid-logo-dark.svg";
  const wordmark = '<img class="logo" alt="Astrid" src="' + url(logo) + '">';
  const header = title => `<header>${wordmark}<span>${title}</span></header>`;
  const home = `<img class="home" src="${url("sources/home-demo.png")}">`;
  const footer = `<footer>${credit}</footer>`;
  const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="480" viewBox="0 0 1920 480">
<title>Astrid</title><rect width="1920" height="480" fill="${paper}"/>
${read(logo).replace(/[ \t]+$/gm, "").replace(/^[\s\S]*?<svg /, '<svg x="644" y="87" width="632" height="164" ').replace(/<title>.*?<\/title>/, "")}
${tide.replace("<svg ", '<svg y="278" width="1920" height="202" ')}
</svg>`;
  if (name === "banner") writeFileSync(`banners/banner-${dark ? "dark" : "light"}.svg`, banner);
  const content = {
    banner,
    social: `<aside>${wordmark}A macOS client for Silo</aside>${home}
      <footer>${credit.replace(" · www", "<br>www")}</footer>`,
    library: `${header("Library")}${home}${footer}`,
    playback: `${header("Video playback")}<img class="player" src="${url("sources/player.png")}">${footer}`,
    features: `${wordmark}<main>${features.map(([icon, title, detail]) =>
      `<article>${read("sources/icons/" + icon + ".svg").trim()}
       <h2>${title}</h2>${detail}</article>`).join("")}</main><img class="wave" src="${url(assets + "astrid-tide.svg")}">`,
  };
  return `<!doctype html><meta charset="utf-8"><style>
    @font-face {font-family:Nunito;src:url("${url(assets + "fonts/nunito-latin.woff2")}");font-weight:400 700}
    body {margin:0;overflow:hidden;background:${paper};color:${ink};font:500 32px/1.25 Nunito}
    img {display:block}
    header {display:flex;align-items:center;justify-content:space-between;margin:58px 150px 0;font-size:50px;font-weight:600;letter-spacing:-1px}
    header img {width:320px}
    footer {position:absolute;bottom:28px;width:100%;text-align:center;font-size:20px}
    .home {position:absolute;box-shadow:${dark ? "0 0 0 2px #f3ece43d,0 14px 40px #0009" : "0 14px 38px #17120f40"};border-radius:14px}
    aside {position:absolute;left:62px;top:232px}
    aside img {width:343px;margin-bottom:28px}
    .social .home {width:1440px;left:476px;top:88px}
    .social footer {left:62px;bottom:42px;width:auto;text-align:left;font-size:15px;line-height:1.35}
    .library .home {width:1620px;top:237px;left:150px}
    .library footer {bottom:54px}
    .player {width:1712px;margin:14px auto 0}
    .features .logo {width:390px;margin:98px auto 0}
    main {display:flex;margin:136px 90px 0;text-align:center}
    article {flex:1;font-size:30px}
    article svg {color:${dark ? "#90acf0" : "#285fe0"}}
    h2 {font-size:46px;font-weight:700;letter-spacing:-1px;margin:30px 0 10px}
    .wave {position:absolute;width:100%;bottom:0;height:202px}
  </style><body class="${name}">${content[name]}</body>`;
}

try {
  for (const [name, [width, height]] of Object.entries(sizes)) {
    mkdirSync(folders[name], { recursive: true });
    const pair = [];
    for (const theme of ["light", "dark"]) {
      const base = `${folders[name]}/${name}-${theme}`;
      writeFileSync(temp + "/art.html", composition(name, theme === "dark"));
      run(chrome, "--headless", "--no-first-run", "--disable-background-networking",
        "--user-data-dir=" + temp + "/chrome", "--hide-scrollbars", "--force-color-profile=srgb",
        "--virtual-time-budget=1500", `--window-size=${width},${height}`,
        "--screenshot=" + temp + "/art.png", url(temp + "/art.html"));
      run("magick", temp + "/art.png", "-strip", "-define", "png:compression-level=9", base + ".png");
      run("cwebp", "-quiet", "-q", "94", "-sharp_yuv", "-m", "6", base + ".png", "-o", base + ".webp");
      pair.push(base + ".png");
    }
    const row = temp + "/" + name + ".png";
    run("magick", ...pair, "-resize", "900x", "-bordercolor", "#ffffff", "-border", "10", "+append", row);
    rows.push(row);
  }
  run("magick", ...rows, "-append", "-strip", "contact-sheet.png");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
