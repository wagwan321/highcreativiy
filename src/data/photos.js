// Every photo on the site, by name. Each one ships as AVIF and WebP in several widths;
// the browser takes the smallest that fills its box. Masters live in assets/masters (not in git).
import sizes from './image-sizes.json'

const files = import.meta.glob('/assets/{wall,pieces}/*.{avif,webp}', { eager: true, query: '?url', import: 'default' })

const sets = {}
for (const [path, url] of Object.entries(files)) {
  const [, name, width, ext] = path.match(/^\/assets\/(.+)-(\d+)\.(avif|webp)$/)
  const set = (sets[name] ??= { avif: [], webp: [] })
  set[ext].push({ width: Number(width), url })
}

const toSrcSet = (list) => list.map((f) => `${f.url} ${f.width}w`).join(', ')

function photo(name) {
  const set = sets[name]
  if (!set) throw new Error(`No photo called ${name}`)
  set.avif.sort((a, b) => a.width - b.width)
  set.webp.sort((a, b) => a.width - b.width)
  const [width, height] = sizes[name]
  return { avif: toSrcSet(set.avif), webp: toSrcSet(set.webp), src: set.webp[1].url, width, height }
}

export const wallLit = photo('wall/wall-lit')
export const wallDusk = photo('wall/wall-dusk')
// The same wall before anything was put on it: lamps on with empty niches, lamps off with no shelf either.
export const wallBare = photo('wall/wall-bare')
export const wallBareDusk = photo('wall/wall-bare-dusk')
// The same wall put together upright for phones: two niches over three under a shorter shelf, 1600 x 2700 units.
export const tallLit = photo('wall/tall-lit')
export const tallDusk = photo('wall/tall-dusk')
export const tallBare = photo('wall/tall-bare')
export const tallBareDusk = photo('wall/tall-bare-dusk')
export const nichePhoto = (slug) => photo(`wall/niche-${slug}`)
export const piecePhoto = (slug) => photo(`pieces/${slug}`)
export const storePhoto = photo('pieces/store')
