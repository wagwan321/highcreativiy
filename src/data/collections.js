// Store content. Piece names and notes describe what the Instagram photos show;
// the owner still has to confirm real names, sizes and materials (see PRODUCT.md).
import { nichePhoto, piecePhoto } from './photos.js'

// TODO(owner): the store's WhatsApp business number, international format, digits only.
export const WHATSAPP_NUMBER = ''
export const INSTAGRAM_URL = 'https://www.instagram.com/highcreativity.lb/'
export const MAPS_URL = 'https://maps.app.goo.gl/8tYuDYZ6o9yfMVDm6'

// TODO(owner): the Higgsfield intro film for the first screen. Drop the file in assets/film/ and
// import it here (e.g. `import introFilm from '/assets/film/intro.mp4'`); the store wall still is its poster.
export const INTRO_FILM = null

// TODO(owner): exact street address and opening hours. Until then the site sends people to Maps and WhatsApp.
export const STORE_PLACE = 'Dbayeh, Lebanon'

export function pieceMessage(piece, collection) {
  return `Hello High Creativity, I'd like to ask about the ${piece.name} (${collection.name}) I saw on your website.`
}

export function whatsappLink(message) {
  const text = encodeURIComponent(message)
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
    : `https://wa.me/?text=${text}`
}

const catalogue = [
  {
    slug: 'paintings',
    name: 'Paintings',
    line: 'Figures in motion, bold colour and a little drama, framed and ready to hang.',
    pieces: [
      { slug: 'lady-in-red', name: 'Lady in red', note: 'Framed painting',
        alt: 'Framed painting of a seated woman in a red dress with a glass of wine under a street lamp' },
      { slug: 'woman-with-umbrella', name: 'Woman with umbrella', note: 'Painting, wood frame',
        alt: 'Framed painting of a dancing woman with a blue umbrella, her blue skirt covered in yellow flowers' },
      { slug: 'cubist-portrait', name: 'Cubist portrait', note: 'Art print',
        alt: 'Cubist-style portrait print in blue, green, red and black' },
    ],
  },
  {
    slug: 'wall-sculpture',
    name: 'Wall sculpture',
    line: 'Pieces built in layers, cut and painted so light and shadow do part of the work.',
    pieces: [
      { slug: 'layered-faces', name: 'Layered faces', note: 'Painted wood relief, a pair',
        alt: 'Two layered wooden wall faces in a cubist style, painted in blue, ochre, orange and black' },
      { slug: 'calligraphy-relief', name: 'Calligraphy relief', note: 'Arabic script over a geometric field',
        alt: 'Geometric relief panel with gold Arabic calligraphy over grey, red and blue blocks' },
    ],
  },
  {
    slug: 'art-objects',
    name: 'Art objects',
    line: 'Things for a shelf or a table that change the room around them.',
    pieces: [
      { slug: 'sculpted-vase', name: 'Sculpted vase', note: 'Glazed ceramic, gloss red',
        alt: 'Glossy red ceramic vase with sharp sculpted ridges on one side, on a plaster ledge' },
      { slug: 'embrace-sculpture', name: 'Embrace sculpture', note: 'Black lacquer on a stone base',
        alt: 'Tall black lacquered sculpture, an upright figure of eight with two spheres, on a stone base' },
      { slug: 'tic-tac-toe', name: 'Tic-tac-toe set', note: 'A table game for when guests come over',
        alt: 'Black tic-tac-toe board with orange crosses and teal rings on an orange surface' },
    ],
  },
  {
    slug: 'chocolate',
    name: 'Chocolate',
    line: 'Arrangements for every celebration, in the slate and orange boxes that carry the house monogram.',
    pieces: [
      { slug: 'orange-domes', name: 'Orange domes', note: 'Filled chocolates, speckled shell',
        alt: 'Close-up of glossy orange chocolate domes with a speckled finish' },
      { slug: 'monogram-box', name: 'Monogram box', note: 'Slate lid, orange edge',
        alt: 'Two slate gift boxes with an orange stripe and the HC High Creativity monogram on the lid' },
      { slug: 'sleeve-box', name: 'Sleeve box', note: 'A slim line of wrapped pieces',
        alt: 'Long orange sleeve box printed with the HC monogram, slid open on a row of wrapped chocolates' },
    ],
  },
  {
    slug: 'faith-and-keepsakes',
    name: 'Faith & keepsakes',
    line: 'A symbol of faith, a memory to keep. Souvenirs for baptisms and communions, figurines and candles.',
    pieces: [
      { slug: 'baptism-plaques', name: 'Baptism plaques', note: 'Gold relief on white, wheat motif',
        alt: 'White plaque with a gold relief of the Virgin Mary and ears of wheat' },
      { slug: 'figurines', name: 'Figurines', note: 'The Holy Family, the Virgin and more',
        alt: 'White porcelain figurines of the Holy Family and the Virgin and Child on a glass shelf' },
      { slug: 'pillar-candles', name: 'Pillar candles', note: 'Ivory, ribbed, several heights',
        alt: 'Four ivory ribbed pillar candles of different heights' },
    ],
  },
]

// Photos are matched by slug: assets/wall/niche-<collection>, assets/pieces/<piece>.
export const collections = catalogue.map((c) => ({
  ...c,
  niche: nichePhoto(c.slug),
  pieces: c.pieces.map((p) => ({ ...p, photo: piecePhoto(p.slug) })),
}))

export function findCollection(slug) {
  return collections.find((c) => c.slug === slug)
}

export function findPiece(collectionSlug, pieceSlug) {
  const collection = findCollection(collectionSlug)
  if (!collection) return {}
  const index = collection.pieces.findIndex((p) => p.slug === pieceSlug)
  return { collection, piece: collection.pieces[index], index }
}
