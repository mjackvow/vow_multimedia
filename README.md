# Vow Multimedia

Business website for Vow Multimedia in Driekop, South Africa. Includes Home, Services, Portfolio and About Me pages.

## Build

Run `node build.mjs` with Node.js 20 or later. The command generates the site in `dist/`. Vercel uses the same command and serves extensionless URLs such as `/services` and `/portfolio`.

## Update the website

- Edit `content.mjs` to change the business details, service prices or founder details.
- The current service prices are provisional amounts in South African rand. Confirm the rates with the business before presenting them as final.
- Video playback uses the original YouTube upload.

## Refresh the albums

Update `album-definitions.json` if a folder or album cover changes. Run `python scripts/import-photos.py path/to/business-photo-folders` with Pillow installed. The import removes duplicates within each folder, upscales and lightly sharpens small images, and creates the gallery manifest, full-size WebP images and lazy-loaded thumbnails. Commit the generated `public/albums/` and `album-photos.json` updates together. `albums.mjs` selects the homepage carousel photos, and `story.mjs` selects the About images from the ABOUT folder.
