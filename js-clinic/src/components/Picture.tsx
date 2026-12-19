import { img, srcSet } from '../data/content'

type Props = { name: string; alt: string; className?: string; sizes?: string; eager?: boolean; width?: number; height?: number }

export default function Picture({ name, alt, className = '', sizes = '(max-width: 768px) 100vw, 50vw', eager, width, height }: Props) {
  return (
    <img
      src={img(name)}
      srcSet={srcSet(name)}
      sizes={srcSet(name) ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      width={width}
      height={height}
      className={className}
    />
  )
}
