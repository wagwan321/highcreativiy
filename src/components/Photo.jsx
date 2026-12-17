import { forwardRef } from 'react'
import { TALL_QUERY } from '../lib/walk.js'

const Photo = forwardRef(function Photo({ photo, tall, tallSizes, sizes, alt = '', className, loading = 'lazy', fetchPriority }, ref) {
  return (
    <picture className={className}>
      {tall && <source media={TALL_QUERY} type="image/avif" srcSet={tall.avif} sizes={tallSizes} />}
      {tall && <source media={TALL_QUERY} type="image/webp" srcSet={tall.webp} sizes={tallSizes} />}
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <source type="image/webp" srcSet={photo.webp} sizes={sizes} />
      <img ref={ref} src={photo.src} width={photo.width} height={photo.height} alt={alt} loading={loading} fetchpriority={fetchPriority} decoding="async" />
    </picture>
  )
})

export default Photo
