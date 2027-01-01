# Astrid marketing graphics

[Compare all light and dark exports](contact-sheet.webp) or [inspect the original captures](sources/captures/).

The approved design, **Library at a glance**, pairs the Astrid wordmark with a window or detail from the app. The three swipes along the lower edge come from the [sign-in artwork](sources/astrid-tide.svg). Keep the curves and colours intact. The surrounding surface changes between Midnight Slate and warm white. Astrid stays dark.

Use WebP in documentation and PNG for social uploads. The GitHub preview must be selected in repository settings. Use the Open Graph image for link metadata.

| Placement | Pixels | Light | Dark |
| --- | --- | --- | --- |
| README banner | 1920 × 480 | [WEBP](banners/banner-light.webp) · [PNG](banners/banner-light.png) · [SVG](banners/banner-light.svg) | [WEBP](banners/banner-dark.webp) · [PNG](banners/banner-dark.png) · [SVG](banners/banner-dark.svg) |
| GitHub social preview | 1280 × 640 | [WEBP](social/social-light.webp) · [PNG](social/social-light.png) | [WEBP](social/social-dark.webp) · [PNG](social/social-dark.png) |
| Open Graph | 1200 × 630 | [WEBP](social/open-graph-light.webp) · [PNG](social/open-graph-light.png) | [WEBP](social/open-graph-dark.webp) · [PNG](social/open-graph-dark.png) |
| Community links | 640 × 320 | [WEBP](compact/link-light.webp) · [PNG](compact/link-light.png) | [WEBP](compact/link-dark.webp) · [PNG](compact/link-dark.png) |
| Playback announcement | 1920 × 900 | [WEBP](features/features-light.webp) · [PNG](features/features-light.png) | [WEBP](features/features-dark.webp) · [PNG](features/features-dark.png) |
| Home | 1920 × 1080 | [WEBP](screenshots/library-light.webp) · [PNG](screenshots/library-light.png) | [WEBP](screenshots/library-dark.webp) · [PNG](screenshots/library-dark.png) |
| Films | 1920 × 1080 | [WEBP](screenshots/playback-light.webp) · [PNG](screenshots/playback-light.png) | [WEBP](screenshots/playback-dark.webp) · [PNG](screenshots/playback-dark.png) |
| Television | 1920 × 1080 | [WEBP](features/television-light.webp) | [WEBP](features/television-dark.webp) |
| Audiobooks | 1920 × 1080 | [WEBP](features/audiobooks-light.webp) | [WEBP](features/audiobooks-dark.webp) |
| Collections | 1920 × 1080 | [WEBP](features/collections-light.webp) | [WEBP](features/collections-dark.webp) |
| Subtitles | 1920 × 1080 | [WEBP](features/subtitles-light.webp) | [WEBP](features/subtitles-dark.webp) |
| Appearance | 1920 × 1080 | [WEBP](features/appearance-light.webp) | [WEBP](features/appearance-dark.webp) |
| Playback settings | 1920 × 1080 | [WEBP](features/preferences-light.webp) | [WEBP](features/preferences-dark.webp) |

## README screenshots

The banner introduces Home with the tagline **Your Silo library on Mac.** In the [gallery](../README.md#inside-astrid), the first row follows a film from its details to playback. The next row pairs a series with an episode. The wider audiobook card shows the chapter list alongside the listening controls. Connection and sign-in appear together under setup. The screenshot links open lossless captures.

Use [light and dark WebP cards](gallery/) at 1200 × 820 for pairs and 1920 × 800 for the audiobook player. Run `node marketing/sources/export.mjs gallery` for just these images. The `showcase` list controls their order in the contact sheet. Keep the two READMEs in the same order. Settings and collection graphics are available separately for documentation.

## Rebuild and extend

The [Node exporter](sources/export.mjs), repository wordmarks, [Nunito](sources/fonts/) and lossless WebP captures are the editable masters. Use Node.js 24, Google Chrome, ImageMagick 7 and cwebp. Set `CHROME` to the browser executable if needed. From the repository root, run the following to rebuild all variants and save self-contained SVG masters outside the checkout.

```sh
MASTERS="$HOME/Astrid-masters" node marketing/sources/export.mjs
```

Omit `MASTERS` for normal exports. To iterate on one pair, run `node marketing/sources/export.mjs social/social`. Every export refreshes the contact sheet using the files on disk.

For a feature, add a lossless capture under `sources/captures/`, record its pixel dimensions in `captures` and add a short label to `gallery`. For a release, copy the playback announcement row in `layouts`, give it a unique path and replace the label with the release name. The tuples set the canvas, wordmark position and width, text baseline and size, swipe height, capture key and capture position and width. Keep text clear of the window. Inspect both themes at full size and 320 pixels wide.

## Capture and rights

These images come from the running macOS app, Astrid 0.15.0, using the Silo demo. Home ends above Continue Watching. The television banner isolates the episode picker. The gallery uses cropped details from [Sherlock Holmes (1954), including The Case of Lady Beryl](https://www.fesfilms.com/public-domain/television/sh.html), listed as public domain by Festival Films. The crops exclude separate promotional posters and cast portraits. The audiobook uses the app’s own cover placeholder. The connection and sign-in windows use the updated frontend in an isolated copy of the app, with blank credentials and only the public demo address. No private account or server details are needed. No music library was available on this demo.

Capture a single window with macOS Screen Recording access. Accessibility can help navigate. Crop out unrelated art and personal information, convert to sRGB and strip metadata before adding sources. Never add raw desktop captures. Confirm the rights to each visible work before export.

[Big Buck Bunny](https://peach.blender.org/about/) © 2008 Blender Foundation / [www.bigbuckbunny.org](https://www.bigbuckbunny.org/), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Screenshots are cropped and scaled. Keep this credit with Home, film, banner, compact and sharing images wherever they appear. See the [Blender Foundation credit instructions](https://peach.blender.org/about/).

Keep the [Nunito SIL Open Font License](sources/fonts/OFL.txt) with redistributed font files and embedded SVG sources. The [Astrid artwork guidelines](../README.md#when-should-these-assets-be-used) apply to the mark and wordmarks. The demo’s other posters, portraits and recording files are excluded.
