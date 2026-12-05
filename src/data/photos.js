/* Wildlife photos from Wikimedia Commons (hot-linked thumbnails).
   Each licence requires credit: shown in the footer ("Photo credits"). Images are resized/cropped for display. */
const thumb = (dir, file, w) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${dir}/${file}/${w}px-${file}`;

const list = [
  { cap: 'gal1', dir: '8/83', file: 'Elephant_running.jpg', w: 960, h: 725,
    author: 'Byrdyak (Volodymyr Burdiak)', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { cap: 'gal2', dir: '0/00', file: 'Wildebeest-during-Great-Migration.JPG', w: 960, h: 483,
    author: 'Bjørn Christian Tørrissen', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { cap: 'gal3', dir: 'a/a1', file: 'Lions_Family_Portrait_Masai_Mara.jpg', w: 960, h: 640,
    author: 'Benh LIEU SONG', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { cap: 'gal4', dir: '4/40', file: 'Male_Cheetahs%2C_Maasai_Mara_%2843941746162%29.jpg', w: 960, h: 640,
    author: 'Ray in Manila', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
  { cap: 'gal5', dir: '2/2d', file: 'Tsavo_east_panorama.jpg', w: 960, h: 334,
    author: 'Łukasz Ciesielski', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
  { cap: 'gal6', dir: '5/57', file: 'Maasai_Mara_National_Reserve_Kenya.jpg', w: 960, h: 640,
    author: 'Svein-Magne Tunli – tunliweb.no', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
];

export const PHOTOS = list.map((p) => ({
  ...p,
  src: thumb(p.dir, p.file, 960),
  full: thumb(p.dir, p.file, 1280),
  page: `https://commons.wikimedia.org/wiki/File:${p.file}`,
}));
