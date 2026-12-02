/**
 * CASE STUDIES — every project with a dedicated editorial page.
 * Order matches the Projects section on the landing page and drives the
 * "Next project" link at the bottom of each page.
 * To give another project a page: add a data file here and list it below.
 */
import hampi from './hampi.js';
import ikeaSmartAisle from './ikea-smart-aisle.js';
import sonyAerolife from './sony-aerolife.js';
import utmtSociety from './utmt-society.js';

export const CASE_LIST = [hampi, ikeaSmartAisle, sonyAerolife, utmtSociety];

export const getCase = (slug) => CASE_LIST.find((c) => c.slug === slug);

export function getNextCase(slug) {
  const i = CASE_LIST.findIndex((c) => c.slug === slug);
  return CASE_LIST[(i + 1) % CASE_LIST.length];
}

/** The project before this one (the first project's previous is the last). */
export function getPrevCase(slug) {
  const i = CASE_LIST.findIndex((c) => c.slug === slug);
  return CASE_LIST[(i - 1 + CASE_LIST.length) % CASE_LIST.length];
}
