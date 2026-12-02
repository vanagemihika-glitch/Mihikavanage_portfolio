/**
 * SITE CONTENT — edit text here.
 */
export const SITE = {
  name: 'Mihika Vanage',
  first: 'MIHIKA',
  last: 'VANAGE',
  statement: 'Designing visual experiences through curiosity, culture and creativity.',
  descriptor: ['Communication Designer', 'Visual Thinker', 'Creative Explorer'],
  location: 'Mumbai, India',
  coords: '19.0760° N, 72.8777° E',
  email: 'vanagemihika@gmail.com',
  phone: { label: '+91 8828158228', tel: '+918828158228' },
  instagram: { label: '@mihika.vanage', url: 'https://instagram.com/' },
  linkedin: { label: 'in/mihikavanage', url: 'https://linkedin.com/' },
  year: 2026,
};

export const NAV = [
  { id: 'index', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/**
 * SERVICES — About › Services list. `img` is the hover preview (from /Images),
 * `pos` is the object-position used to frame it in the 2:1 preview.
 */
import svcBranding from '../../Images/Hampi.jpg';
import svcMotion from '../../Images/Motion graphic.jpeg';
import svcStrategy from '../../Images/Brand strategy.png';
import svcUiUx from '../../Images/IKEA HORIZONTAL.png';

export const SERVICES = [
  { title: 'Branding', img: svcBranding },
  { title: 'Motion Graphics', img: svcMotion },
  { title: 'Brand Strategy', img: svcStrategy },
  { title: 'UI/UX Design', img: svcUiUx },
];

export const DISCIPLINES = [
  'Branding',
  'Visual Identity',
  'Graphic Design',
  'UI / UX',
  'Digital Experiences',
  'Art Direction',
  'Motion Graphics',
  'Typography',
  'Editorial',
  'Creative Experimentation',
];
