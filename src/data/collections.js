// Store content. Piece names and notes describe what the Instagram photos show;
// the owner still has to confirm real names, sizes and materials (see PRODUCT.md).
import paintingsNiche from '/assets/plates/niche-paintings.png'
import sculptureNiche from '/assets/plates/niche-wall-sculpture.png'
import objectsNiche from '/assets/plates/niche-art-objects.png'
import chocolateNiche from '/assets/plates/niche-chocolate.png'
import faithNiche from '/assets/plates/niche-faith.png'

import ladyRed from '/assets/img/painting-lady-red.webp'
import umbrella from '/assets/img/art-umbrella.webp'
import cubistFace from '/assets/img/print-cubist-face.webp'
import faces from '/assets/img/art-faces.webp'
import calligraphy from '/assets/img/art-calligraphy.webp'
import vase from '/assets/img/decor-vase.webp'
import sculpture from '/assets/img/decor-sculpture.webp'
import tictactoe from '/assets/img/object-tictactoe-clean.webp'
import domes from '/assets/img/choc-domes.webp'
import boxes from '/assets/img/choc-boxes.webp'
import sleeve from '/assets/img/choc-orange-box.webp'
import plaques from '/assets/img/faith-plaques.webp'
import figurines from '/assets/img/faith-figurines.webp'
import candles from '/assets/img/candles.webp'
import storeWall from '/assets/img/store-wall.webp'

export { storeWall }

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

export const collections = [
  {
    slug: 'paintings',
    name: 'Paintings',
    niche: paintingsNiche,
    line: 'Figures in motion, bold colour and a little drama, framed and ready to hang.',
    pieces: [
      { slug: 'lady-in-red', name: 'Lady in red', note: 'Framed painting', image: ladyRed,
        alt: 'Framed painting of a seated woman in a red dress with a glass of wine under a street lamp' },
      { slug: 'woman-with-umbrella', name: 'Woman with umbrella', note: 'Painting, wood frame', image: umbrella,
        alt: 'Framed painting of a woman holding a blue umbrella, her skirt filled with yellow flowers' },
      { slug: 'cubist-portrait', name: 'Cubist portrait', note: 'Art print', image: cubistFace,
        alt: 'Cubist-style portrait print in blue, green, red and black' },
    ],
  },
  {
    slug: 'wall-sculpture',
    name: 'Wall sculpture',
    niche: sculptureNiche,
    line: 'Pieces built in layers, cut and painted so light and shadow do part of the work.',
    pieces: [
      { slug: 'layered-faces', name: 'Layered faces', note: 'Painted wood relief, a pair', image: faces,
        alt: 'Two layered wooden wall faces in a cubist style, painted in blue, ochre, orange and black' },
      { slug: 'calligraphy-relief', name: 'Calligraphy relief', note: 'Arabic script over a geometric field', image: calligraphy,
        alt: 'Geometric relief panel with gold Arabic calligraphy over grey, red and blue blocks' },
    ],
  },
  {
    slug: 'art-objects',
    name: 'Art objects',
    niche: objectsNiche,
    line: 'Things for a shelf or a table that change the room around them.',
    pieces: [
      { slug: 'sculpted-vase', name: 'Sculpted vase', note: 'Glazed ceramic, gloss red', image: vase,
        alt: 'Glossy red ceramic vase with sharp sculpted ridges, standing in a white niche' },
      { slug: 'embrace-sculpture', name: 'Embrace sculpture', note: 'Black lacquer on a stone base', image: sculpture,
        alt: 'Tall black lacquered sculpture of two looping forms' },
      { slug: 'tic-tac-toe', name: 'Tic-tac-toe set', note: 'A table game for when guests come over', image: tictactoe,
        alt: 'Black tic-tac-toe board with orange crosses and teal rings on an orange surface' },
    ],
  },
  {
    slug: 'chocolate',
    name: 'Chocolate',
    niche: chocolateNiche,
    line: 'Arrangements for every celebration, in the slate and orange boxes that carry the house monogram.',
    pieces: [
      { slug: 'orange-domes', name: 'Orange domes', note: 'Filled chocolates, speckled shell', image: domes,
        alt: 'Close-up of glossy orange chocolate domes with a speckled finish' },
      { slug: 'monogram-box', name: 'Monogram box', note: 'Slate lid, orange edge', image: boxes,
        alt: 'Slate gift boxes with an orange stripe and the HC High Creativity monogram on a dark glass table' },
      { slug: 'sleeve-box', name: 'Sleeve box', note: 'A slim line of wrapped pieces', image: sleeve,
        alt: 'Long orange sleeve box printed with the HC monogram, in front of a slate gift box' },
    ],
  },
  {
    slug: 'faith-and-keepsakes',
    name: 'Faith & keepsakes',
    niche: faithNiche,
    line: 'A symbol of faith, a memory to keep. Souvenirs for baptisms and communions, figurines and candles.',
    pieces: [
      { slug: 'baptism-plaques', name: 'Baptism plaques', note: 'Gold relief on white, wheat motif', image: plaques,
        alt: 'White plaques with gold relief of the Virgin Mary and the Last Supper, framed by wheat' },
      { slug: 'figurines', name: 'Figurines', note: 'The Holy Family, the Virgin and more', image: figurines,
        alt: 'White religious figurines of the Holy Family and the Virgin on a glass shelf' },
      { slug: 'pillar-candles', name: 'Pillar candles', note: 'Ivory, ribbed, several heights', image: candles,
        alt: 'Ivory ribbed pillar candles of different heights' },
    ],
  },
]

export function findCollection(slug) {
  return collections.find((c) => c.slug === slug)
}

export function findPiece(collectionSlug, pieceSlug) {
  const collection = findCollection(collectionSlug)
  if (!collection) return {}
  const index = collection.pieces.findIndex((p) => p.slug === pieceSlug)
  return { collection, piece: collection.pieces[index], index }
}
