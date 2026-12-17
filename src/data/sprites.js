// The pieces on the wall, each cut out of the wall photograph so it can move on its own.
// Boxes are [left, top, width, height] in the photograph's units (2560 wide), so at rest every
// piece covers itself in the picture exactly.
import boxes from './sprites.json'

const urls = import.meta.glob('/assets/sprites/*.webp', { eager: true, query: '?url', import: 'default' })

const sprite = (name) => {
  const [x, y, w, h] = boxes[name]
  return { name, url: urls[`/assets/sprites/${name}.webp`], style: { '--x': x, '--y': y, '--w': w, '--h': h } }
}

export const shelfSprite = sprite('shelf')
// The shorter shelf of the upright wall. Its place is in stage.css.
export const tallShelf = urls['/assets/sprites/shelf-tall.webp']

// Back to front, as they stand.
export const spritesFor = Object.fromEntries(Object.entries({
  paintings: ['painting'],
  'wall-sculpture': ['face-a', 'face-b'],
  'art-objects': ['vase'],
  chocolate: ['box-b', 'box-a', 'dome-b', 'dome-c', 'dome-a'],
  'faith-and-keepsakes': ['candle-a', 'candle-b', 'family', 'virgin'],
}).map(([slug, names]) => [slug, names.map(sprite)]))
