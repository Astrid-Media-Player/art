# Astrid marketing graphics

[Open the full contact sheet](contact-sheet.png) to compare light and dark backgrounds. The app keeps its dark appearance in both.

| Graphic | Size in pixels | Light | Dark |
| --- | --- | --- | --- |
| Repository banner | 1920 × 480 | [SVG](banners/banner-light.svg) · [PNG](banners/banner-light.png) · [WebP](banners/banner-light.webp) | [SVG](banners/banner-dark.svg) · [PNG](banners/banner-dark.png) · [WebP](banners/banner-dark.webp) |
| GitHub social preview | 1280 × 640 | [PNG](social/social-light.png) · [WebP](social/social-light.webp) | [PNG](social/social-dark.png) · [WebP](social/social-dark.webp) |
| Library | 1920 × 1080 | [PNG](screenshots/library-light.png) · [WebP](screenshots/library-light.webp) | [PNG](screenshots/library-dark.png) · [WebP](screenshots/library-dark.webp) |
| Video playback | 1920 × 1200 | [PNG](screenshots/playback-light.png) · [WebP](screenshots/playback-light.webp) | [PNG](screenshots/playback-dark.png) · [WebP](screenshots/playback-dark.webp) |
| Feature overview | 1920 × 900 | [PNG](features/features-light.png) · [WebP](features/features-light.webp) | [PNG](features/features-dark.png) · [WebP](features/features-dark.webp) |

## Editing and export

Edit the layouts in [export.mjs](sources/export.mjs). The banner SVGs can also be edited in a vector editor. The script uses the repository wordmarks and the [source assets](sources/).

From the repository root, run `node marketing/sources/export.mjs` to replace all exports and the contact sheet. It uses Node.js 24, Google Chrome, ImageMagick 7 and cwebp. Set the CHROME environment variable to the browser executable if it differs from the macOS default.

## Screenshots and credits

The [Home crop](sources/home-demo.png) comes from Astrid 0.12.0 connected to the Silo demo. The [Player window](sources/player.png) comes from the [Astrid repository](https://github.com/Astrid-Media-Player/astrid/blob/6939476d/images/player.png). The feature overview uses icons. Theme music plays on movie and show pages when enabled on a supported server.

Big Buck Bunny © 2008 Blender Foundation / [www.bigbuckbunny.org](https://www.bigbuckbunny.org/). The [splash artwork](https://peach.blender.org/wp-content/uploads/bbb-splash.png) and film frame appear in scaled and framed screenshots, with Home cropped. Keep the credits with each use under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). See [Blender’s credit instructions](https://peach.blender.org/about/).

The layouts use [Nunito under the SIL Open Font License](sources/fonts/OFL.txt) and [Phosphor Icons under the MIT licence](sources/icons/LICENSE). Preserve these notices with redistributed sources. The [Astrid artwork guidelines](../README.md#when-should-these-assets-be-used) apply to the brand assets.
