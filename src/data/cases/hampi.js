/**
 * HAMPI — case study content (rendered by src/components/CaseStudy.jsx).
 * See ./_shared.js for how to add text and images.
 */
import hero from '../../../Images/Hampi.jpg';
import logo from '../../../Images/Hampi image logo.png';
import briefPhoto from '../../../Images/Hampi brief.png';
import archM from '../../../Images/Poster (1).jpg'; // identity — arches with the "m" form
import archSingle from '../../../Images/Poster.jpg'; // identity — single arch form
import logoConstruction from '../../../Images/Screenshot 2026-12-02 113439.png'; // logo construction
import clearSpace from '../../../Images/Clear space.png'; // guidelines 01
import campaignConcept from '../../../Images/CAMPAIGN CONCEPT.png'; // campaign — Apni Nazar, Apni Hampi
import busStop from '../../../Images/Bus stop.png'; // campaign — outdoor
import directionSign from '../../../Images/Direction sign.png';
import billboard from '../../../Images/Bill board (2).png';
import printAd from '../../../Images/Print ad.png'; // campaign — print
import printPoster1 from '../../../Images/print Image 3 (1).png';
import printPoster2 from '../../../Images/print Image 3 (2).png';
import printPoster3 from '../../../Images/print Image 3 (3).png';
import tshirtFront from '../../../Images/TSHIRT  front.png'; // campaign — collaterals
import tshirtBack from '../../../Images/tshirt back.png';
import cap from '../../../Images/Cap 1.png';
import tote from '../../../Images/Tote bag.png';
import tablet from '../../../Images/LAPTOP LOGO.png';
import appIcon from '../../../Images/Untitled Design (2).png'; // phone home screen with the Hampi app (1920 × 1080)

// brand logo. size = the PNG's pixel size; box = where the artwork sits inside it
// (measured from the file's transparency), so only the empty margin is trimmed.
const LOGO = {
  src: logo,
  alt: 'Hampi',
  size: { w: 2880, h: 1620 },
  box: { x: 286, y: 116, w: 2406, h: 1410 },
};

export default {
  slug: 'hampi',
  title: 'Hampi',
  accent: '#C98B4A',
  background: '#000000', // jet black (this page only)
  capsHeadings: true, // index and section headings in capitals
  backArrowOnly: true, // top back link shows just "←"
  heroLayout: 'split', // logo left, summary right, metadata row under one divider
  navAlt: true, // site header on this page: arrow left, links centred, name right, no clock

  logo: LOGO, // brand logo in place of the text title

  summarySmall: true, // summary set small, as supporting text under the logo
  summary:
    'Reimagining Hampi as a destination brand, translating its history, culture and architecture into a distinctive identity and a cohesive visual experience across every touchpoint.',
  hero: { src: hero, ratio: '16 / 9', alt: 'Hampi — city identity' },
  info: [
    { label: 'Category', value: 'Branding & Visual Identity' },
    { label: 'Project type', value: 'City Branding' },
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Visual Identity Designer' },
    { label: 'Duration', value: 'Academic Project · 6 months' },
  ],

  // Section descriptions below are first drafts — edit freely.
  sections: [
    {
      id: 'brief',
      nav: 'The brief',
      heading: 'The brief',
      layout: 'lead',
      blocks: [
        {
          type: 'lead',
          text: 'The project involved creating a comprehensive brand identity for Hampi, from its logo and visual system to transforming its heritage and culture into a unified destination brand through campaigns, brand applications and interactive experiences.',
          label: 'Project brief',
        },
        {
          // full photograph at its own proportions (1672 × 941), words loop over it
          type: 'words',
          src: briefPhoto,
          ratio: '1672 / 941',
          alt: 'Hampi temple gateway at sunset',
          words: ['HERITAGE', 'ARCHITECTURE', 'TIMELESS', 'AUTHENTIC', 'CULTURE', 'NATURE', 'SPIRITUAL'],
        },
      ],
    },
    {
      id: 'identity',
      nav: 'The identity',
      heading: 'The identity',
      // heading on the left, introduction on the right (set in off-white at heading size)
      textAlign: 'right', // introduction set flush right
      text: 'Inspired by Hampi’s iconic arches, carved pillars, temple architecture and traditional crafts, translated into distinctive letterforms that create a contemporary city identity.',
      textStyle: 'lead',
      blocks: [
        {
          type: 'pair',
          // each image at its own proportions — nothing cropped
          images: [
            { src: archM, ratio: '2579 / 3413', alt: 'Hampi pavilion arches with the terracotta “m” letterform' },
            { src: archSingle, ratio: '2579 / 3416', alt: 'Hampi arch framing a ruin, with the terracotta arch form' },
          ],
          // non-breaking space keeps "historic monuments." together
          caption: 'Drawing inspiration from the arches and intricate architectural details of Hampi’s historic monuments.',
          captionAlign: 'right', // ends at the right edge of the second image
        },
        { type: 'subhead', text: 'Logo construction' },
        {
          type: 'image',
          src: logoConstruction,
          ratio: '1006 / 607',
          alt: 'Hampi logo construction — h + a + m + p + i with photographs of the city',
          caption:
            'The stylised letters echo Hampi’s ruins, while the sun-inspired dot completes the identity. The arch forms and curves draw from Hampi’s architecture and elephant heritage.',
        },
      ],
    },
    {
      id: 'guidelines',
      nav: 'The guidelines',
      heading: 'The guidelines',
      noText: true, // heading only — no introduction beside it
      blocks: [
        // 01 — clear space
        { type: 'subhead', no: '01', text: 'Clear space' },
        {
          type: 'split',
          wide: true, // the diagram takes the larger share, up to its own 567px width
          image: { src: clearSpace, ratio: '567 / 746', alt: 'Hampi logo clear-space construction grid', maxWidth: 567 },
          text: 'Clear space keeps the Hampi logo distinct and uncluttered. The arch acts as the measuring unit, defining the logo’s protected area and ensuring visual balance.',
        },

        // 02 — colour variations: drawn from the full-resolution logo file in the
        // brand colours (sampled from the original variation images), so they stay
        // sharp at any size. Same artwork, colours, size and placement as before.
        { type: 'subhead', no: '02', text: 'Colour variations' },
        {
          type: 'swatches',
          logo: LOGO,
          width: 54, // logo width, % of the tile
          y: 53, // logo centre, % of the tile height
          items: [
            { bg: '#656D3A', fg: '#F9F3DB', alt: 'Cream logo on olive green' },
            { bg: '#FAF2DF', fg: '#9C3D21', alt: 'Terracotta logo on cream' },
            { bg: '#FCB02C', fg: '#656D3A', alt: 'Olive green logo on saffron yellow' },
            { bg: '#9C3D21', fg: '#F9F3DB', alt: 'Cream logo on terracotta' },
          ],
        },

        // 03 — logo sizing: the original logo file at three sizes on the dark page.
        // Widths are proportional to the real sizes, 2 cm : 6 cm : 12 cm (1 : 3 : 6).
        { type: 'subhead', no: '03', text: 'Logo sizing' },
        {
          type: 'sizes',
          logo: LOGO,
          ratio: '787 / 437', // same footprint as before
          items: [
            { label: 'Small', size: '2 cm', w: 6.5 },
            { label: 'Medium', size: '6 cm', w: 19.5 },
            { label: 'Large', size: '12 cm', w: 39 },
          ],
        },
        {
          type: 'note',
          text: 'The logo is designed to remain clear and recognisable across different scales, from compact applications to larger formats.',
        },
      ],
    },
    {
      id: 'campaign',
      nav: 'The campaign',
      heading: 'The campaign',
      textAlign: 'right', // introduction set flush right
      text: 'Everyone experiences Hampi differently; through its spirituality, architecture, history, food, culture and local life. Each perspective becomes a memory they carry away. Every side of Hampi leaves something with you.',
      textStyle: 'lead',
      blocks: [
        // Apni Nazar, Apni Hampi — campaign artwork on the dark page. `crop` drops the
        // file's thin paper border; `clip` keeps only the photographs + green panel
        // (both measured from the file, in its pixels), so no paper background remains.
        // The file itself is untouched.
        {
          type: 'campaign-hero',
          src: campaignConcept,
          size: { w: 693, h: 482 },
          crop: { x: 4, y: 2, w: 689, h: 480 },
          clip: 'polygon(0% 0%, 68.254% 0%, 68.254% 34.025%, 100% 34.025%, 100% 68.672%, 68.254% 68.672%, 68.254% 100%, 0% 100%)',
          alt: 'Apni Nazar, Apni Hampi — campaign artwork',
          logo: LOGO,
          logoAt: { x: 506, y: 30, w: 187 }, // in the open space top right, flush with the right edge
        },

        // 01 — outdoor branding
        { type: 'subhead', no: '01', text: 'Outdoor branding' },
        {
          type: 'pair',
          images: [
            { src: busStop, ratio: '4 / 5', alt: 'Bus stop branding — Apni Nazar, Apni Hampi' },
            { src: directionSign, ratio: '4 / 5', alt: 'Directional signage — Hemakuta Hill' },
          ],
        },
        { type: 'image', src: billboard, ratio: '16 / 9', alt: 'Billboard branding in a metro station' },

        // 02 — print advertisements
        { type: 'subhead', no: '02', text: 'Print advertisements' },
        { type: 'image', src: printAd, ratio: '7468 / 4320', alt: 'Travel journal cover and newspaper advertisement' },
        {
          type: 'mosaic',
          big: { src: printPoster3, ratio: '2120 / 2928', alt: 'Poster — What I see… What I take.' },
          small: [
            { src: printPoster1, ratio: '2124 / 2928', alt: 'Poster — Apni Nazar, Apni Hampi, stone chariot' },
            { src: printPoster2, ratio: '2144 / 2928', alt: 'Poster — Explore your kind of Hampi' },
          ],
        },

        // 03 — brand collaterals (image-led; every image at its exact proportions)
        { type: 'subhead', no: '03', text: 'Brand collaterals' },
        // t-shirts: front + back, equal heights
        {
          type: 'row',
          images: [
            { src: tshirtFront, w: 3100, h: 4320, alt: 'Hampi T-shirt — front' },
            { src: tshirtBack, w: 3372, h: 4320, alt: 'Hampi T-shirt — back' },
          ],
        },
        // cap + tote: the cap leads (3 : 2), the tote sits lower on the shared baseline
        {
          type: 'row',
          cols: ['minmax(0, 3fr)', 'minmax(0, 2fr)'],
          align: 'end',
          images: [
            { src: cap, w: 2432, h: 3172, alt: 'Hampi cap' },
            { src: tote, w: 941, h: 1672, alt: 'Hampi tote bag' },
          ],
        },
        // digital: tablet + app icon, equal heights
        {
          type: 'row',
          images: [
            { src: tablet, w: 1024, h: 1536, alt: 'Hampi on a tablet screen' },
            { src: appIcon, w: 1920, h: 1080, alt: 'Hampi app icon on a phone home screen' },
          ],
        },
      ],
    },
    {
      id: 'impact',
      nav: 'The impact',
      heading: 'The impact',
      layout: 'bare', // the logo leads this section
      blocks: [
        {
          type: 'statement',
          logo: LOGO,
          paragraphs: [
            'Created a distinctive destination identity celebrating Hampi’s heritage, while ‘Apni Nazar, Apni Hampi’ inspired personal discovery and cultural connection.',
          ],
        },
      ],
    },
  ],
};
