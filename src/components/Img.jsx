import { useState } from 'react';
import { img } from '../data/images.js';

/**
 * Responsive placeholder image.
 * `w` = the largest width this slot needs on desktop; a half-size
 * variant is offered to small screens via srcSet.
 */
export default function Img({ src, w = 1200, sizes = '50vw', alt = '', className = '', mono = false, eager = false, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className={`img-fallback ${className}`} aria-hidden="true" />;

  const isRemote = src.startsWith('unsplash:');
  const small = Math.round(w * 0.5);
  return (
    <img
      src={img(src, w)}
      srcSet={isRemote ? `${img(src, small)} ${small}w, ${img(src, w)} ${w}w` : undefined}
      sizes={isRemote ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={`${className}${mono ? ' is-mono' : ''}`}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
