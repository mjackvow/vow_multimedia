import { readFileSync } from 'node:fs';

const readJson = (name) => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const definitions = readJson('./album-definitions.json');
const manifest = readJson('./album-photos.json');

function photoIn(album, photo, alt) {
  const base = `/albums/${album.id}/${photo.key}`;
  return { ...photo, alt, url: `${base}.webp`, thumb: `${base}-thumb.webp` };
}

function findPhoto(album, prefix) {
  const photo = manifest[album.id].find(item => item.key.split('-')[0] === prefix);
  if (!photo) throw new Error(`Missing photo ${prefix} in ${album.id}`);
  return photo;
}

export const albums = definitions.map(album => ({
  ...album,
  href: `/portfolio/${album.id}`,
  coverPhoto: photoIn(album, findPhoto(album, album.cover), album.alt),
  photos: manifest[album.id].map((photo, index) =>
    photoIn(album, photo, photo.key.split('-')[0] === album.cover ? album.alt : `${album.name}, photo ${index + 1}`)),
}));

export const albumById = (id) => {
  const album = albums.find(item => item.id === id);
  if (!album) throw new Error(`Unknown album ${id}`);
  return album;
};

export const featuredSlides = [
  ['weddings', '684283126', 'Bride and bridesmaids standing together in a garden', 'Wedding portraits'],
  ['weddings', '558986649', 'Bride and groom exchanging rings during their ceremony', 'The ceremony'],
  ['weddings', '686524288', 'Bride and groom smiling together in a garden', 'Newlyweds', '14%'],
  ['weddings', '684430779', 'Close-up bridal portrait under a blue veil', 'Bridal portrait'],
  ['weddings', '560375365', 'Wedding couple in matching traditional attire', 'Traditional wedding'],
  ['wedding-films', '558009656', 'Vow Multimedia camera crew filming under a wedding marquee', 'Behind the wedding film'],
  ['weddings', '684380779', 'Groom and groomsmen in black suits on a lawn', 'The groomsmen'],
  ['weddings', '654202644', 'A couple in copper outfits standing on a stage with their guests', 'Wedding reception'],
  ['weddings', '558890875', 'Bride and bridesmaids holding bouquets in a courtyard', 'The bridal party'],
  ['behind-the-camera', '682663907', 'Videographer operating a camera outdoors', 'On location'],
  ['weddings', '655060919', 'Bride with a bouquet beside the groom in a white dinner jacket', 'Bride and groom', '15%'],
  ['weddings', '558868186', 'Bride seated at a table outdoors with flowers nearby', 'Garden wedding'],
  ['events', '551043294', 'Reception table with gold plates, orange napkins and glassware', 'Reception details'],
  ['weddings', '742129826', 'Bride holding a bouquet beside the groom in a cream suit', 'Wedding couple', '20%'],
  ['weddings', '558867121', 'Bride and groom sitting on a lawn with their wedding party behind them', 'The wedding party'],
].map(([id, prefix, alt, name, position]) => {
  const album = albumById(id);
  return { ...photoIn(album, findPhoto(album, prefix), alt), name, position, href: album.href };
});

export function photoTag(photo, { full = false, eager = false } = {}) {
  return `<img src="${full ? photo.url : photo.thumb}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}
