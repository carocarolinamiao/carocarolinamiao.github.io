// 作品说明来自 Portfolio 2_23.pdf 的图注。原文没有图注的作品只放图片，不写说明（Carolina 2026-12-09 的决定）。
// 图片在 public/images/art/。title 可以留空，留空时只显示材料、尺寸和年份。
export type Artwork = {
  src: string;
  w: number;
  h: number;
  title?: string;
  medium?: string; // 例如 "Oil on canvas"
  size?: string;
  year?: string;
  alt: string;
};

export const artworks: Artwork[] = [
  { src: '/images/art/p13a.webp', w: 1430, h: 1800, medium: 'Oil on canvas', size: '50 × 40 cm', year: '2023', alt: 'Painting of many hands reaching in to touch and paint a magenta face' },
  { src: '/images/art/p13b.webp', w: 1280, h: 1635, medium: 'Oil on canvas', size: '28 × 22 in', year: '2023', alt: 'Painting of a crowd of women’s faces at different ages, tightly packed' },
  { src: '/images/art/p17a.webp', w: 1280, h: 1598, alt: 'Portrait of a red-haired woman holding a hairless cat' },
  { src: '/images/art/p12b.webp', w: 1353, h: 1713, medium: 'Oil on canvas', size: '24 × 30 in', year: '2022', alt: 'Two girls in pink standing among hanging blue fabric' },
  { src: '/images/art/p14a.webp', w: 1280, h: 1595, medium: 'Oil on canvas', size: '28 × 22 in', year: '2023', alt: 'Canal with boats seen past a red column, in swirling brushwork' },
  { src: '/images/art/p19b.webp', w: 1800, h: 1259, medium: 'Oil on canvas', size: '34 × 48 cm', year: '2022', alt: 'Night scene of a lit building reflected in dark water' },
  { src: '/images/art/p16a.webp', w: 1758, h: 1280, alt: 'Sunset over a lake framed by dark trees' },
  { src: '/images/art/p15b.webp', w: 1557, h: 1280, medium: 'Oil on canvas', size: '18 × 24 in', year: '2022', alt: 'Woman in a headscarf resting her chin on her hands' },
  { src: '/images/art/p12a.webp', w: 1376, h: 1732, medium: 'Oil on canvas', size: '24 × 30 in', year: '2022', alt: 'View through an open doorway onto a sunlit riverbank' },
  { src: '/images/art/p14b.webp', w: 1191, h: 1584, medium: 'Oil on canvas', size: '36 × 30 cm', year: '2022', alt: 'Garden path lined with sunflowers leading to a house' },
  { src: '/images/art/p16b.webp', w: 1280, h: 1749, alt: 'City skyline at night with lit towers' },
  { src: '/images/art/p17b.webp', w: 1280, h: 1764, alt: 'Still life of an orange, a bottle and a glass on draped fabric' },
  { src: '/images/art/p18b.webp', w: 1280, h: 1713, alt: 'Still life of headphones, books and scissors on red fabric' },
  { src: '/images/art/p15a.webp', w: 1252, h: 1001, medium: 'Oil on canvas', size: '28 × 24 cm', year: '2021', alt: 'Still life of a red vase, fruit and a glass on patterned cloth' },
  { src: '/images/art/p18a.webp', w: 1305, h: 951, alt: 'Monochrome still life of a bottle and objects on draped cloth' },
  { src: '/images/art/p19a.webp', w: 1006, h: 752, medium: 'Charcoal on paper', size: '22 × 30 cm', year: '2023', alt: 'Charcoal still life of a jug, fruit and bowl on a ledge' },
  { src: '/images/art/p20a.webp', w: 1279, h: 1800, medium: 'Pencil on paper', size: '30 × 45 cm', year: '2023', alt: 'Pencil drawing of a wrench standing in a flowerpot with a shell' },
  { src: '/images/art/p20b.webp', w: 1270, h: 1800, medium: 'Pencil on paper', size: '30 × 45 cm', year: '2023', alt: 'Pencil drawing of a C-clamp holding a crumpled cloth' },
];

export const caption = (a: Artwork) =>
  [a.medium, a.size, a.year].filter(Boolean).join(', ');
