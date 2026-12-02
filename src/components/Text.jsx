/**
 * Typographic reveal primitives.
 *  <Lines>   — each child line sits in a mask and slides up on scroll
 *  <Words>   — splits a string into words that brighten with scroll
 *  <Chars>   — splits a word into characters (hero name)
 */
export function Lines({ as: Tag = 'h2', lines, className = '', delay, auto = true, ...rest }) {
  return (
    <Tag className={className} data-reveal={auto ? 'lines' : undefined} data-delay={delay} {...rest}>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span className="line-inner">{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function Words({ as: Tag = 'p', text, className = '', ...rest }) {
  return (
    <Tag className={className} data-words {...rest}>
      {text.split(' ').map((w, i) => (
        <span className="w" key={i}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}

export function Chars({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((c, i) => (
        <span className="char-mask" key={i} aria-hidden="true">
          <span className="char">{c}</span>
        </span>
      ))}
    </span>
  );
}
