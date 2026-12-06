import sizes from './imageSizes.json'

const dims = sizes as unknown as Record<string, [number, number]>

type ImgProps = {
  name: string
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
  position?: string
}

export function Img({ name, alt, className, priority, sizes: sizesAttr, position }: ImgProps) {
  const [w, h] = dims[name]
  const srcSet = w > 800 ? `/img/${name}-640.webp 640w, /img/${name}.webp ${w}w` : undefined
  return (
    <img
      src={`/img/${name}.webp`}
      srcSet={srcSet}
      sizes={srcSet ? sizesAttr : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  )
}
