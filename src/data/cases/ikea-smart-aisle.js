/**
 * IKEA SMART AISLE — case study content (rendered by src/components/CaseStudy.jsx).
 * See ./_shared.js for how to add text and images.
 */
import hero from '../../../Images/IKEA HORIZONTAL.png'; // same visual as the Projects card
import ikeaLogo from '../../../Images/IKEA logo.png';
import storeVisual from '../../../Images/Ikea visual.png'; // brief — store photograph
import userFlow from '../../../Images/USER FLOW (2).png'; // solution — user journey composite
import screenAR from '../../../Images/Solution image 22 (1).png'; // solution — app screens
import screenWelcome from '../../../Images/Solution image 22 (2).png';
import screenFloors from '../../../Images/Solution image 22 (3).png';
import screenSofas from '../../../Images/Solution image 22 (4).png';
import screenProduct from '../../../Images/Solution image 22 (5).png';

const SCREEN = { w: 2640, h: 1485 }; // pixel size of each single-phone image
import obsStaff from '../../../Images/image for staff.jpeg'; // observations
import obsReading from '../../../Images/read again n again.jpeg';
import obsOverwhelm from '../../../Images/over whelm.jpeg';
import obsWarehouse from '../../../Images/warehouse.jpg';

export default {
  slug: 'ikea-smart-aisle',
  title: 'IKEA Smart Aisle',
  accent: '#E8C547',
  capsHeadings: true, // title, index and section headings in capitals
  heroLayout: 'split', // introduction laid out like Hampi: title left, summary right, metadata row
  backArrowOnly: true, // header like Hampi: just "←" at the top left…
  navAlt: true, // …links centred, name top right, no clock

  // title lockup: the full IKEA logo (blue field + yellow oval, as supplied) + "Smart Aisle"
  titleLogo: {
    src: ikeaLogo,
    alt: 'IKEA',
    size: { w: 1200, h: 675 },
    box: { x: 0, y: 0, w: 1200, h: 675 },
    text: 'SmartAisle',
  },

  summary:
    'Research-led retail intervention simplifying in-store navigation through a mobile-first experience and AR-powered product discovery.',
  hero: { src: hero, ratio: '16 / 9', alt: 'IKEA Smart Aisle — app screens' },
  info: [
    { label: 'Category', value: 'Design Research & Intervention' },
    { label: 'Project type', value: 'Retail Experience Design' },
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Design Strategist' },
    { label: 'Duration', value: 'Academic Project · 4 Months' },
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
          text: 'A research-led retail design project involving six in-store visits, ethnographic research and behavioural analysis to identify shopping pain points at IKEA, translating insights into SmartAisle.',
          label: 'Project brief',
        },
        // store photograph, full content width at its own 16:9 proportions
        { type: 'image', src: storeVisual, ratio: '1672 / 941', alt: 'Inside an IKEA store — shoppers among the aisles' },
      ],
    },
    {
      id: 'observations',
      nav: 'The observations',
      heading: 'The observations',
      noText: true,
      blocks: [
        {
          // four findings from the store visits; every photo in the same 3 : 4 frame,
          // `position` keeps each photo's subject in view
          type: 'observations',
          ratio: '3 / 4',
          items: [
            {
              src: obsStaff,
              label: 'Observation 1',
              text: 'Customers frequently approached staff for product information and location assistance.',
              alt: 'A shopper asking IKEA staff for help',
            },
            {
              src: obsReading,
              label: 'Observation 2',
              text: 'Customers paused frequently to read and compare product information.',
              alt: 'A shopper stopping to read product information',
              position: '50% 60%',
            },
            {
              src: obsOverwhelm,
              label: 'Observation 3',
              text: 'Customers appeared overwhelmed by dense signage and information.',
              alt: 'A showroom floor dense with signage',
              position: '4% 50%', // keeps the red signage wall (and its text) in view
            },
            {
              src: obsWarehouse,
              label: 'Observation 4',
              text: 'Customers experienced fatigue while walking through the warehouse.',
              alt: 'The long aisles of the self-serve warehouse',
            },
          ],
        },
      ],
    },
    {
      id: 'problem',
      nav: 'The problem statement',
      heading: 'The problem statement',
      noText: true, // the statement below is centred instead of sitting beside the heading
      compactAfter: true, // the solution follows closely
      blocks: [
        {
          type: 'centered',
          wide: true, // across the full column, set to run to three lines
          text: 'Shoppers experience difficulty identifying and processing relevant product information amid information-heavy store layouts, leading to cognitive fatigue and frustration while navigating multiple aisles to find products.',
        },
      ],
    },
    {
      id: 'solution',
      nav: 'The solution',
      heading: 'The solution',
      noText: true,
      blocks: [
        {
          // how SmartAisle works — three stages cut from "USER FLOW (2).png" (crop boxes
          // measured in its pixels). The two interface phones reveal one after the other:
          // `layers` split that crop along the front phone's edge.
          type: 'journey',
          src: userFlow,
          size: { w: 1920, h: 1080 },
          stages: [
            {
              title: 'SCAN TO EXPLORE',
              text: 'Scan the QR code at the store entrance to access SmartAisle.',
              crop: { x: 73, y: 265, w: 400, h: 635 },
              alt: 'SmartAisle QR-code signage at the store entrance',
            },
            {
              title: 'OPEN THE INTERFACE & BROWSE',
              text: 'Explore store sections, navigate floors, discover products and access relevant product information.',
              crop: { x: 740, y: 289, w: 555, h: 603 },
              layers: [
                'polygon(0% 0%, 50.63% 0%, 50.63% 89.7%, 48.29% 96.35%, 48.29% 100%, 0% 100%)',
                'polygon(50.63% 0%, 100% 0%, 100% 100%, 48.29% 100%, 48.29% 96.35%, 50.63% 89.7%)',
              ],
              alt: 'SmartAisle interface — welcome screen and floor sections',
            },
            {
              title: 'EXPERIENCE AR',
              text: 'Point your camera to view product details in AR.',
              crop: { x: 1508, y: 294, w: 289, h: 576 },
              alt: 'SmartAisle AR camera recognising products',
            },
          ],
        },
        {
          // the app, screen by screen — five single-phone images composed into one row.
          // Each phone is cut along its bezel (crop measured in its 2640 × 1485 image),
          // so the light backgrounds drop away; set on a gentle arc.
          type: 'phones',
          offsets: [4, 0, -4, 0, 4],
          items: [
            { src: screenWelcome, size: SCREEN, crop: { x: 1052, y: 116, w: 595, h: 1223 }, alt: 'SmartAisle — welcome screen' },
            { src: screenFloors, size: SCREEN, crop: { x: 1017, y: 132, w: 597, h: 1235 }, alt: 'SmartAisle — select floor and sections' },
            { src: screenSofas, size: SCREEN, crop: { x: 1040, y: 160, w: 585, h: 1207 }, alt: 'SmartAisle — browsing sofas' },
            { src: screenProduct, size: SCREEN, crop: { x: 1018, y: 124, w: 609, h: 1259 }, alt: 'SmartAisle — product details and warehouse location' },
            { src: screenAR, size: SCREEN, crop: { x: 1062, y: 156, w: 583, h: 1229 }, alt: 'SmartAisle — AR product detection' },
          ],
        },
      ],
    },
    {
      id: 'how-it-helps',
      nav: 'How it helps?',
      heading: 'How it helps',
      noText: true,
      blocks: [
        {
          type: 'results',
          rows: [
            {
              title: 'Customer Experience',
              text: 'Deliver a more intuitive, interactive and seamless in-store shopping journey.',
            },
            {
              title: 'Reduced Cognitive Load',
              text: 'Access relevant product information instantly without having to search, remember or process excessive details.',
            },
            {
              title: 'Real-Time Stock Availability',
              text: 'Check live stock availability, view quantities and locate products in the warehouse.',
            },
            {
              title: 'Product Discovery',
              text: 'Increase product visibility through AR exploration and easier access to product information.',
            },
          ],
        },
      ],
    },
  ],
};
