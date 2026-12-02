/**
 * LAAPATAA LADIES — Publication Design case study (rendered by src/components/CaseStudy.jsx).
 * Lives at the former UTMT Society route (/work/utmt-society) so the Projects card link keeps working.
 * See ./_shared.js for how to add text and images.
 */
// pages of the book (each 2304 × 2880)
import p06 from '../../../Images/6.jpg';
import p07 from '../../../Images/7.jpg';
import p08 from '../../../Images/8.jpg';
import p09 from '../../../Images/9.jpg';
import p16 from '../../../Images/16.jpg';
import p17 from '../../../Images/17.jpg';
import p18 from '../../../Images/18.jpg';
import p19 from '../../../Images/19.jpg';

const page = (src, no) => ({ src, w: 2304, h: 2880, alt: `Laapataa Ladies — page ${no}` });
import hero from '../../../Images/Lapatta ladies ( cover pictur.jpg'; // hero image on this page
import phool from '../../../Images/phool png.png'; // main characters — Phool (transparent PNG)

export default {
  slug: 'utmt-society',
  title: 'Laapataa Ladies',
  accent: '#E0206A', // the pink full stop after the title (from the cover)
  background: '#000000', // pure black, as on Hampi
  capsHeadings: true, // title, index and section headings in capitals
  heroLayout: 'split', // introduction laid out like Hampi: title left, summary right, metadata row
  backArrowOnly: true, // header like Hampi: just "←" at the top left…
  navAlt: true, // …links centred, name top right, no clock
  titleSize: 'clamp(40px, 5.4vw, 108px)', // a little smaller than the default text title
  introRefHeight: true, // keep Hampi's spacing down to the divider
  summary:
    'A creative reimagining of Laapataa Ladies, transforming its narrative into a concept-driven publication through visual storytelling and editorial design.',
  hero: { src: hero, ratio: '16 / 9', alt: 'Laapataa Ladies — publication cover' },
  info: [
    { label: 'Category', value: 'Publication Design' },
    { label: 'Project type', value: 'Publication' },
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Visual Designer' },
    { label: 'Duration', value: '1 Month' },
  ],

  sections: [
    {
      id: 'brief',
      nav: 'The brief',
      heading: 'The brief',
      layout: 'lead',
      compactAfter: true, // tighter gap before The main characters
      blocks: [
        {
          type: 'lead',
          text: 'A creative reimagining of Laapataa Ladies, transforming its story into a concept-driven publication through visual storytelling and editorial design.',
          label: 'Project brief',
          balance: true, // full column width, lines balanced
        },
      ],
    },
    {
      id: 'characters',
      nav: 'The main characters',
      heading: 'The main characters',
      noText: true, // heading only — the description sits under the illustration
      blocks: [
        {
          type: 'character',
          src: phool,
          w: 1024,
          h: 1536,
          alt: 'Phool — character illustration',
          text: 'Phool is reimagined with a distinctly Indian yet modern identity, blending traditional elements with a youthful, expressive personality. Her innocent, curious and slightly naive nature makes her the heart of this unexpected journey.',
        },
      ],
    },
    {
      id: 'pages',
      nav: 'Pages of the book',
      heading: 'Pages of the book',
      noText: true, // heading only — the spreads speak for themselves
      blocks: [
        {
          type: 'spreads',
          // [left page, right page] per spread, in reading order
          spreads: [
            [page(p06, '06'), page(p07, '07')],
            [page(p08, '08'), page(p09, '09')],
            [page(p16, '16'), page(p17, '17')],
            [page(p18, '18'), page(p19, '19')],
          ],
        },
      ],
    },
  ],
};
