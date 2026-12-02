/**
 * Helpers shared by the case-study data files in this folder.
 *
 * HOW TO FILL A PROJECT PAGE
 * - Text: replace any '' with your copy. Empty strings show as faint placeholders.
 * - Images: put the file in /Images, import it at the top of the project's
 *   data file, and pass it to `slot()`:
 *
 *     import walk from '../../../Images/hampi/walk.jpg';
 *     slot('3 / 2', walk, 'Virupaksha, at dawn')
 *
 *   `slot(ratio)` with no image renders an empty frame of that shape.
 */

/** An image slot: aspect ratio, optional image import, optional caption. */
export const slot = (ratio, src = null, caption = '', extra = {}) => ({ ratio, src, caption, ...extra });

/** The five project-info fields under the title (values to be filled in). */
export const info = () => [
  { label: 'Category', value: '' },
  { label: 'Project type', value: '' },
  { label: 'Year', value: '' },
  { label: 'Role', value: '' },
  { label: 'Duration', value: '' },
];

/**
 * CSS for showing a logo PNG trimmed to its artwork's bounds (`box`, measured from
 * the file's transparency) — used by the case-study hero and the page-transition curtain.
 */
export const logoVars = (logo) => ({
  aspectRatio: `${logo.box.w} / ${logo.box.h}`,
  '--logo-iw': `${(logo.size.w / logo.box.w) * 100}%`,
  '--logo-x': `${(-logo.box.x / logo.box.w) * 100}%`,
  '--logo-y': `${(-logo.box.y / logo.box.h) * 100}%`,
});

/** Placeholder outcome rows. */
export const rows = (n = 3) => Array.from({ length: n }, () => ({ title: '', text: '' }));
