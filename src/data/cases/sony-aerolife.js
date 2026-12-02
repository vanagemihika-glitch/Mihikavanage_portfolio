/**
 * SONY AEROLIFE — case study content (rendered by src/components/CaseStudy.jsx).
 * See ./_shared.js for how to add text and images.
 */
import hero from '../../../Images/Brand strategy.png'; // same visual as the Projects card
import ap1 from '../../../Images/AP 1.jpeg'; // product — key features (AP 1–4, in order)
import ap2 from '../../../Images/AP 2.jpeg';
import ap3 from '../../../Images/AP 3.jpeg';
import ap4 from '../../../Images/AP 4.jpeg';
import briefProduct from '../../../Images/Air Purifier image.png'; // brief — zoomed-out product shot
import strategyBg from '../../../Images/bg for campaign startegy.png'; // campaign strategy — background
// campaign — in display order
import billboardAir from '../../../Images/Bill board for AP 2.png'; // billboards
import billboardRing from '../../../Images/Billboard for AP.png';
import posterLavender from '../../../Images/POSTER  AP 1.png'; // teaser posters (two spaces in this file name)
import posterGreen from '../../../Images/POSTER AP 1.png';
import webSunset from '../../../Images/WEBSITE BANNER AP.png'; // website
import webBlue from '../../../Images/WESBITE BANNER AP 2.png';
import bannerDigital from '../../../Images/AP BANNER 2.png'; // mall & digital banners
import bannerMall from '../../../Images/AP BANNER.png';

export default {
  slug: 'sony-aerolife',
  title: 'Sony AEROLIFE',
  accent: '#6B9B65', // the botanical-green full stop after the title
  background: '#000000', // pure black, as on Hampi
  capsHeadings: true, // title, index and section headings in capitals
  heroLayout: 'split', // introduction laid out like Hampi: title left, summary right, metadata row
  backArrowOnly: true, // header like Hampi: just "←" at the top left…
  navAlt: true, // …links centred, name top right, no clock
  titleSize: 'clamp(40px, 5.4vw, 108px)', // a little smaller than the default text title
  introRefHeight: true, // keep Hampi's spacing down to the divider
  infoWrap: true, // the longer Role value wraps within its column
  summary:
    'A teaser-led launch campaign introducing Sony AEROLIFE, building curiosity and awareness around its upcoming intelligent indoor air wellness system.',
  hero: { src: hero, ratio: '16 / 9', alt: 'Sony AEROLIFE — campaign in a metro station' },
  info: [
    { label: 'Category', value: 'Advertising & Campaign Design' },
    { label: 'Project type', value: 'New Product Launch Campaign' },
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Campaign, Visual Designer' },
    { label: 'Duration', value: '2 Months' },
  ],

  sections: [
    {
      id: 'brief',
      nav: 'The brief',
      heading: 'The brief',
      layout: 'lead',
      blocks: [
        {
          type: 'lead',
          text: 'Launch Sony’s new AEROLIFE air wellness system through a campaign that builds awareness, sparks curiosity and encourages product exploration.',
          label: 'Project brief',
        },
        // full product photograph at its own proportions (1237 × 729) — nothing cropped
        { type: 'image', src: briefProduct, ratio: '1237 / 729', alt: 'Sony AEROLIFE air wellness system in a sunlit living room' },
      ],
    },
    {
      id: 'product',
      nav: 'The product',
      layout: 'bare', // no section heading: the 'Sony AEROLIFE' sub-heading opens the section
      blocks: [
        // 01 — about the product
        { type: 'subhead', text: 'Sony AEROLIFE' },
        {
          type: 'note',
          text: 'Sony AEROLIFE is a newly launched premium air wellness system by Sony, designed to redefine everyday indoor comfort. It combines intelligent air purification, humidity control, personalised fragrance and smart technology into one seamless home appliance.',
        },
        // 02 — key features: four equal frames in a compact 2 × 2 grid.
        // `position` keeps the product details in view inside each crop.
        { type: 'subhead', text: 'Key Features' },
        {
          type: 'features',
          ratio: '4 / 5',
          items: [
            { src: ap1, title: 'Advanced Air Purification', position: '50% 38%', alt: 'Sony AEROLIFE — front view with the illuminated ring' },
            { src: ap2, title: 'Adaptive Climate Control', position: '50% 38%', alt: 'Sony AEROLIFE — angled view of the tower and ring' },
            { src: ap3, title: 'Personalised Scent Diffusion', position: '60% 50%', alt: 'Sony AEROLIFE — touch control panel with air-quality reading' },
            { src: ap4, title: 'Ambient Lighting', position: '50% 50%', alt: 'Sony AEROLIFE — tower with vertical air vents' },
          ],
        },
      ],
    },
    {
      id: 'strategy',
      nav: 'The campaign strategy',
      heading: 'The campaign strategy',
      noText: true, // heading only — the concept follows below
      blocks: [
        // the campaign idea, its supporting line, then the strategy sequence
        // (stages reveal one by one, each followed by its arrow)
        {
          type: 'concept',
          title: 'HD, IN THE AIR',
          text: 'Bringing the refreshing feeling of nature into homes through visuals that evoke freshness, greenery and immersive natural experiences.',
          steps: ['Mass Reach', 'Build Awareness', 'Spark Curiosity', 'Product Recall'],
          bg: strategyBg, // forest scene with the purifier — full-panel background, subtle parallax
        },
      ],
    },
    {
      id: 'campaign',
      nav: 'The campaign',
      heading: 'The campaign',
      // heading on the left, introduction on the right (as on Hampi), right-aligned
      textAlign: 'right',
      text: 'A pre-launch teaser campaign designed to spark curiosity, evoke a feeling of freshness and build anticipation for Sony AEROLIFE’s arrival.',
      textStyle: 'lead',
      blocks: [
        // every artwork at its own exact proportions — nothing cropped

        // 01 — billboards: each full width, one after the other
        { type: 'subhead', no: '01', text: 'Billboards' },
        { type: 'image', src: billboardAir, ratio: '3120 / 1755', alt: 'Billboard — The Air is About to change. Coming Soon.' },
        { type: 'image', src: billboardRing, ratio: '1920 / 1080', alt: 'Billboard — HD, in the Air, framed by the illuminated AEROLIFE ring' },

        // 02 — teaser posters: side by side, equal heights
        { type: 'subhead', no: '02', text: 'Teaser posters' },
        {
          type: 'row',
          images: [
            { src: posterLavender, w: 1383, h: 2294, alt: 'Teaser poster — Feel scent of fragrance in every breath, lavender field' },
            { src: posterGreen, w: 1549, h: 2295, alt: 'Teaser poster — Let the Pure Air find its way to you' },
          ],
        },

        // 03 — website: both laptop mockups side by side, equal heights
        { type: 'subhead', no: '03', text: 'Website' },
        {
          type: 'row',
          images: [
            { src: webSunset, w: 1882, h: 1211, alt: 'Sony website banner for AEROLIFE on a laptop — sunset' },
            { src: webBlue, w: 1814, h: 1211, alt: 'Sony website banner for AEROLIFE on a laptop — blue sky' },
          ],
        },

        // 04 — mall & digital banners: side by side, equal heights
        { type: 'subhead', no: '04', text: 'Mall & digital banners' },
        {
          type: 'row',
          images: [
            { src: bannerDigital, w: 1513, h: 1940, alt: 'Digital banner on a metro platform — HD, IN THE AIR.' },
            { src: bannerMall, w: 1064, h: 1890, alt: 'Hanging mall banner — HD, IN THE AIR.' },
          ],
        },
      ],
    },
  ],
};
