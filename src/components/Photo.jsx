import { forwardRef } from 'react'

const Photo = forwardRef(function Photo({ photo, sizes, alt = '', className, loading = 'lazy', fetchPriority }, ref) {
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      <img ref={ref} src={photo.src} width={photo.width} height={photo.height} alt={alt} loading={loading} fetchpriority={fetchPriority} decoding="async" />
    </picture>
  )
})

export default Photo
