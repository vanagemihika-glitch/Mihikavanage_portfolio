import { IMG } from './images.js';

/**
 * PROJECTS — placeholder case studies.
 * Replace text and images with your real work. Every field is used
 * by both the homepage gallery and the case-study page template.
 */
export const PROJECTS = [
  {
    slug: 'hampi',
    no: '01',
    title: 'Hampi',
    full: 'Hampi — City Branding',
    category: 'City Branding & Visual Identity',
    tags: ['Branding', 'Identity', 'Wayfinding'],
    year: '2025',
    duration: '10 weeks',
    role: 'Brand strategy, identity design, typography, wayfinding',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    short: 'A living identity for a city of boulders and ruins — built from carved stone, sunlight and the rhythm of the Tungabhadra.',
    intro:
      'How do you brand a place that is already a monument? Hampi explores a flexible city identity drawn from the geometry of Vijayanagara temple architecture and the colour of its granite landscape.',
    overview: [
      'Hampi is a UNESCO World Heritage Site visited by thousands each year, yet its visual presence is fragmented — mismatched signage, generic souvenirs and no shared voice between the town, the ruins and the river.',
      'The brief was to create an identity system that respects the heritage of the site while feeling contemporary enough to live on digital platforms, merchandise, transit and civic communication.',
    ],
    research: {
      text: 'Field visits, archival research and conversations with local guides, shopkeepers and coracle boatmen shaped the direction. I documented carved motifs, stone textures, hand-painted shop signs and the shifting colour of the boulders from dawn to dusk.',
      points: ['142 photographs of carved motifs', '18 interviews with residents', 'Colour sampled at 5 times of day', 'Mapping of 34 signage touchpoints'],
    },
    process:
      'The logotype is constructed from a modular grid derived from temple pillar proportions. A set of 24 glyph-like symbols — abstracted from carvings — forms a pattern language that can recombine for every district and event.',
    outcome:
      'The final system spans a logotype, symbol library, typographic hierarchy, wayfinding signage, a tourism microsite, merchandise and a seasonal festival campaign.',
    results: [['24', 'Modular symbols'], ['6', 'Districts mapped'], ['40+', 'Applications']],
    palette: [
      { name: 'Granite', hex: '#8A7464' },
      { name: 'Ochre Sun', hex: '#C98B4A' },
      { name: 'River Slate', hex: '#4D5C63' },
      { name: 'Limestone', hex: '#E8E0D2' },
    ],
    typeface: { name: 'Instrument Serif', note: 'Display — paired with a grotesk for wayfinding' },
    cover: IMG.hawaMahal,
    thumbs: [IMG.mountainsRed, IMG.backwaterBoat],
    gallery: [IMG.mountainsRed, IMG.goldenTemple, IMG.backwaterBoat, IMG.houseboat, IMG.desertRoad, IMG.swatches, IMG.valley],
  },
  {
    slug: 'ikea-smart-aisle',
    no: '02',
    title: 'IKEA Smart Aisle',
    full: 'IKEA Smart Aisle',
    category: 'UI/UX & Digital Experience',
    tags: ['UI/UX', 'Service Design', 'Retail'],
    year: '2025',
    duration: '8 weeks',
    role: 'UX research, interaction design, UI design, prototyping',
    tools: ['Figma', 'Protopie', 'After Effects'],
    short: 'A phygital aisle companion that turns a warehouse maze into a guided, personal shopping flow.',
    intro:
      'Smart Aisle reimagines the self-serve warehouse — the most stressful moment of an IKEA visit — through a calm, glanceable interface that connects your wishlist to the shelf in front of you.',
    overview: [
      'Shoppers lose time and confidence in the self-serve area: aisle numbers are written down, boxes are hard to identify and multi-package items are frequently missed.',
      'The concept connects the IKEA app wishlist to digital aisle markers and a trolley-mounted screen, guiding people aisle by aisle and confirming every package before checkout.',
    ],
    research: {
      text: 'I shadowed shoppers through two stores, ran contextual interviews and mapped the journey from showroom to checkout. The emotional low point was always the warehouse.',
      points: ['26 shoppers shadowed', 'Journey map across 7 stages', '3 rounds of usability tests', 'Average time saved: 11 min'],
    },
    process:
      'Low-fidelity flows were tested with paper prototypes on actual trolleys. The final UI uses large type, high-contrast product silhouettes and a single primary action per screen.',
    outcome:
      'A working prototype of the app flow, trolley interface and aisle markers — plus a motion language for confirmations and wayfinding cues.',
    results: [['11 min', 'Saved per visit'], ['92%', 'Task success'], ['3', 'Touchpoints']],
    palette: [
      { name: 'Aisle Blue', hex: '#2F4B7C' },
      { name: 'Signal Yellow', hex: '#E8C547' },
      { name: 'Birch', hex: '#EDE6DA' },
      { name: 'Graphite', hex: '#2A2A2A' },
    ],
    typeface: { name: 'Inter Tight', note: 'UI — optimised for glanceable reading' },
    cover: IMG.chairYellow,
    thumbs: [IMG.appLaptop, IMG.sofaGreen],
    gallery: [IMG.sofaGreen, IMG.loungeChairs, IMG.appLaptop, IMG.storeInterior, IMG.livingWarm, IMG.livingModern, IMG.livingWhite],
  },
  {
    slug: 'sony-aerolife',
    no: '03',
    title: 'Sony Aerolife',
    full: 'Sony Aerolife',
    category: 'Brand Campaign & Art Direction',
    tags: ['Campaign', 'Art Direction', 'Photography'],
    year: '2024',
    duration: '6 weeks',
    role: 'Concept, art direction, campaign design, copy',
    tools: ['Photoshop', 'Blender', 'After Effects'],
    short: 'A campaign concept for weightless sound — air, altitude and silence as a visual language.',
    intro:
      'Aerolife is a speculative campaign for a lightweight noise-cancelling headphone. The idea: sound so light it feels like air. Every image is built around altitude, breath and stillness.',
    overview: [
      'Audio advertising is often loud — neon, bass, motion. Aerolife moves in the opposite direction, positioning silence and lightness as the luxury.',
      'The campaign spans key visuals, out-of-home, social motion pieces and an unboxing experience.',
    ],
    research: {
      text: 'Moodboarding started with meteorology, cloud atlases and aerial photography. I studied how luxury brands use negative space and how stillness can be communicated in motion.',
      points: ['Cloud atlas references', 'Aerial photography study', '3 campaign territories', 'Selected: “Weightless”'],
    },
    process:
      'Product renders were composited into aerial landscapes with soft focus and haze. Typography is set small and airy, letting the image breathe.',
    outcome:
      'A campaign toolkit with 6 key visuals, an OOH system, 4 social films and packaging that unfolds like a cloud.',
    results: [['6', 'Key visuals'], ['4', 'Social films'], ['1', 'Unboxing ritual']],
    palette: [
      { name: 'Altitude', hex: '#A9B8C6' },
      { name: 'Haze', hex: '#E3E6E8' },
      { name: 'Ink', hex: '#151617' },
      { name: 'Sun Yellow', hex: '#E4B43A' },
    ],
    typeface: { name: 'Inter Tight Light', note: 'Airy, generous tracking' },
    cover: IMG.headphonesYellow,
    thumbs: [IMG.oceanAerial, IMG.headphonesWhite],
    gallery: [IMG.headphonesWhite, IMG.oceanAerial, IMG.mountainsCloud, IMG.headphonesClose, IMG.fogForest, IMG.headphonesStudio, IMG.fashionShades],
  },
  {
    slug: 'utmt-society',
    no: '04',
    title: 'UTMT Society',
    full: 'UTMT Society',
    category: 'Website & Digital Experience',
    tags: ['Web Design', 'Development', 'Identity'],
    year: '2024',
    duration: '7 weeks',
    role: 'Art direction, web design, interaction design',
    tools: ['Figma', 'Webflow', 'GSAP'],
    short: 'A digital home for a design and culture society — editorial, modular and always in motion.',
    intro:
      'UTMT Society needed a website that felt more like a publication than a club page. The result is a modular editorial system for events, essays, members and archives.',
    overview: [
      'The society publishes talks, workshops and member work, but everything lived across scattered social posts.',
      'The new platform gives each piece of content its own editorial layout while keeping the system easy for student volunteers to update.',
    ],
    research: {
      text: 'I audited 30 cultural institution websites and ran workshops with members to understand what the society actually is: a collective, a publication and a calendar.',
      points: ['30 site audits', '2 member workshops', 'Content model of 6 types', 'CMS designed for volunteers'],
    },
    process:
      'A strict 12-column grid gives freedom for asymmetric layouts. Interactions are subtle: reveals on scroll, cursor-following previews and a live event ticker.',
    outcome:
      'A responsive website with a CMS, a component library and a motion guideline document.',
    results: [['3×', 'Event sign-ups'], ['48', 'Components'], ['6', 'Content types']],
    palette: [
      { name: 'Society Blue', hex: '#3A5BA0' },
      { name: 'Paper', hex: '#F4F3EF' },
      { name: 'Ink', hex: '#101010' },
      { name: 'Signal', hex: '#D9D9D6' },
    ],
    typeface: { name: 'JetBrains Mono', note: 'Metadata & system labels' },
    cover: IMG.archBlue,
    thumbs: [IMG.dashboardDark, IMG.archCubes],
    gallery: [IMG.dashboard, IMG.archWhite, IMG.designTablet, IMG.dashboardDark, IMG.archCubes, IMG.deskTop, IMG.archGlass],
  },
  {
    slug: 'games-people-play',
    no: '05',
    title: 'Games People Play',
    full: 'Games People Play',
    category: 'Interactive Concept & Design',
    tags: ['Interaction', 'Behaviour', 'Exhibition'],
    year: '2024',
    duration: '9 weeks',
    role: 'Concept, research, interaction & exhibition design',
    tools: ['Figma', 'TouchDesigner', 'Illustrator'],
    short: 'An interactive installation about the invisible games we play in everyday social life.',
    intro:
      'Inspired by transactional analysis, Games People Play turns everyday social patterns — small talk, one-upmanship, the polite refusal — into playable, physical-digital games.',
    overview: [
      'Every conversation has rules we never say out loud. The project makes these rules visible through a series of playful interactions.',
      'Visitors move through five game stations, each revealing a behavioural pattern and how they personally respond to it.',
    ],
    research: {
      text: 'Research combined psychology literature, observation in public spaces and playtesting with friends and strangers. Each game went through several paper prototypes.',
      points: ['5 social “games” defined', '40+ playtesters', 'Paper → digital prototypes', 'Exhibition at college show'],
    },
    process:
      'A monochrome visual language inspired by chess notation keeps the focus on behaviour. Each station has its own pictogram, rule card and screen interaction.',
    outcome:
      'An exhibition with five interactive stations, a printed rulebook and a take-home behaviour card.',
    results: [['5', 'Game stations'], ['300+', 'Visitors played'], ['1', 'Rulebook']],
    palette: [
      { name: 'Board Black', hex: '#141414' },
      { name: 'Board White', hex: '#EFEDE8' },
      { name: 'Arcade Blue', hex: '#3D5AFE' },
      { name: 'Warning Red', hex: '#C44536' },
    ],
    typeface: { name: 'JetBrains Mono', note: 'Rules, notation, scores' },
    cover: IMG.chessMono,
    thumbs: [IMG.arcade, IMG.gameOver],
    gallery: [IMG.chessWood, IMG.retroComputer, IMG.arcade, IMG.controller, IMG.gameOver, IMG.darkCubes, IMG.neonStreet],
  },
  {
    slug: 'motion-experiments',
    no: '06',
    title: 'Motion Experiments',
    full: 'Motion Experiments',
    category: 'Motion Graphics & Visual Storytelling',
    tags: ['Motion', '3D', 'Storytelling'],
    year: '2023 — Ongoing',
    duration: 'Ongoing',
    role: 'Motion design, 3D, sound design',
    tools: ['After Effects', 'Blender', 'Cinema 4D'],
    short: 'An ongoing series of short loops exploring form, rhythm, colour and the poetry of movement.',
    intro:
      'A personal practice: one short loop at a time. Motion Experiments is where I test ideas about rhythm, material and colour without a brief.',
    overview: [
      'Each experiment starts with a single constraint — one shape, one colour, one sound — and grows from there.',
      'The series has become a playground for techniques later used in client and academic work.',
    ],
    research: {
      text: 'References range from Bauhaus stage design and Oskar Fischinger to contemporary generative art. I keep a sketchbook of motion notations before going digital.',
      points: ['60+ loops created', 'Notation sketchbook', 'Sound-led experiments', 'Shared weekly'],
    },
    process:
      'Loops are built in Blender and After Effects. Many begin as typographic studies and evolve into abstract material tests.',
    outcome:
      'A growing archive of loops, a motion reel and a set of reusable animation principles.',
    results: [['60+', 'Loops'], ['1', 'Showreel'], ['∞', 'In progress']],
    palette: [
      { name: 'Deep Teal', hex: '#1F4E5A' },
      { name: 'Violet', hex: '#5B4BC4' },
      { name: 'Coral', hex: '#E06D5A' },
      { name: 'Night', hex: '#0E0E12' },
    ],
    typeface: { name: 'Inter Tight', note: 'Kinetic type studies' },
    cover: IMG.ribbon3d,
    thumbs: [IMG.colourCorridor, IMG.fluidSwirl],
    gallery: [IMG.colourCorridor, IMG.neonStreet, IMG.fluidSwirl, IMG.teal3d, IMG.blueWaves3d, IMG.fluidPink, IMG.inkSmoke],
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);

export function getNeighbours(slug) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const n = PROJECTS.length;
  return {
    prev: PROJECTS[(i - 1 + n) % n],
    next: PROJECTS[(i + 1) % n],
  };
}
