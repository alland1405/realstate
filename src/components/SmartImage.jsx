/**
 * Responsive image helper.
 *
 * Unsplash URLs are expanded into a srcset at sensible widths so phones never
 * download desktop-sized architecture photography. Below-the-fold images are
 * lazy-loaded; the hero opts into eager + high priority. Media wrappers set
 * an aspect-ratio in CSS, so images never cause layout shift.
 */
export default function SmartImage({
  src,
  alt,
  sizes = '100vw',
  widths = [480, 768, 1024, 1440, 1920],
  priority = false,
  className = '',
  ...rest
}) {
  const isUnsplash = typeof src === 'string' && src.includes('images.unsplash.com')

  const build = (width) =>
    isUnsplash ? `${src}?auto=format&fit=crop&w=${width}&q=${priority ? 80 : 72}` : src

  const srcSet = isUnsplash ? widths.map((w) => `${build(w)} ${w}w`).join(', ') : undefined

  return (
    <img
      src={build(priority ? 1920 : 1024)}
      srcSet={srcSet}
      sizes={isUnsplash ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
