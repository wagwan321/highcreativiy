export default function Plate({ plate, sizes, alt = '', className, loading = 'eager', fetchPriority }) {
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={plate.srcSet} sizes={sizes} />
      <img src={plate.png} alt={alt} loading={loading} fetchpriority={fetchPriority} decoding="async" />
    </picture>
  )
}
