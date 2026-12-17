// Store content. The painted metal faces, the chocolate gift box and the tic-tac-toe game carry the store's own
// wording from Instagram. The other names and notes describe what the photos show; the owner still has to
// confirm them, and all sizes: none are posted (see PRODUCT.md).
import { nichePhoto, piecePhoto } from './photos.js'

export const PHONE = '+961 3 686 473'
export const PHONE_URL = `tel:${PHONE.replace(/\s/g, '')}`
// The same number, the way WhatsApp links want it: digits only.
export const WHATSAPP_NUMBER = PHONE.replace(/\D/g, '')
export const INSTAGRAM_URL = 'https://www.instagram.com/highcreativity.lb/'
// Google's own embed of the store's listing (https://maps.app.goo.gl/8tYuDYZ6o9yfMVDm6), with its pin and name.
export const MAP_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300!2d35.5990292!3d33.9484699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f3f242fa3c1ef%3A0x2ac73f4a510fe71d!2sHigh%20Creativity%20Lebanon!5e0!3m2!1sen!2slb'

// TODO(owner): the Higgsfield intro film for the first screen. Drop the file in assets/film/ and
// import it here (e.g. `import introFilm from '/assets/film/intro.mp4'`); the store wall still is its poster.
export const INTRO_FILM = null

// Address and hours as on the store's Google Maps listing, read 2026-12-17.
export const STORE_PLACE = 'Dbayeh, Lebanon'
export const STORE_ADDRESS = 'Zouq El Kharab, Dbayeh, Lebanon'
// The times hold together on one line.
export const STORE_HOURS = 'Monday to Saturday, 10:00\u00a0to\u00a019:00'
export const STORE_CLOSED = 'Closed on Sunday'

// The Christmas arrangements take themselves off the site after this day. Bring them back next year by moving it.
const CHRISTMAS_ENDS = new Date(2027, 0, 6, 23, 59)

// WhatsApp is for prices and orders only (the owner's rule): every WhatsApp link names the piece it is about.
export function orderLink(piece, collection) {
  const what = piece.season ? `"${piece.name}" ${piece.season} arrangement` : `${piece.name} (${collection.name})`
  const message = `Hello High Creativity, I saw the ${what} on your website. I'd like to ask about the price and how to order it.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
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
      { slug: 'layered-faces', name: 'Painted metal faces', note: 'Wall pieces, from a set of six',
        alt: 'Two painted metal wall faces in a cubist style, painted in blue, ochre, orange and black' },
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
      { slug: 'tic-tac-toe', name: 'Tic-tac-toe game', note: 'A little fun for the table when guests come over',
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
      { slug: 'monogram-box', name: 'Chocolate gift box', note: 'Slate lid, orange edge',
        alt: 'Two slate gift boxes with an orange stripe and the HC High Creativity monogram on the lid' },
      { slug: 'sleeve-box', name: 'Sleeve box', note: 'A slim line of wrapped pieces',
        alt: 'Long orange sleeve box printed with the HC monogram, slid open on a row of wrapped chocolates' },
      // Named with the store's own words, from its posts of 14 December 2026.
      { slug: 'merry-and-bright', season: 'Christmas', name: 'Merry and bright', note: 'Glass bowl, red bauble, our own ribbon',
        alt: 'Wide glass bowl of chocolates wrapped in green, orange and brown, with a red glitter bauble on top and an orange High Creativity ribbon around the rim' },
      { slug: 'cheers-to-christmas', season: 'Christmas', name: 'Cheers to Christmas', note: 'White bowl with a bottle and a tree',
        alt: 'Large white bowl of cube chocolates with a bottle of red wine, a cream Christmas tree with a gold star and an orange ribbon bow' },
      { slug: 'starlit-and-sweet', season: 'Christmas', name: 'Starlit and sweet', note: 'Pink faceted bowl, a star on top',
        alt: 'Pink faceted footed bowl with a red collar, filled with foil-wrapped chocolates under a clear star' },
      { slug: 'jewel-of-the-table', season: 'Christmas', name: 'Jewel of the table', note: 'Turquoise and amber, on a black foot',
        alt: 'Wide faceted bowl in turquoise and amber on a tall black foot, filled with blue, teal, gold and silver wrapped chocolates' },
      { slug: 'wrapped-with-a-bow', season: 'Christmas', name: 'Wrapped with a bow', note: 'Glass handbag with a little tree',
        alt: 'Clear glass vase shaped like a handbag, filled with red, gold and green wrapped chocolates, with a small snowy tree and an orange bow' },
      { slug: 'festive-to-the-brim', season: 'Christmas', name: 'Festive to the brim', note: 'Orange and green glass jar with its lid',
        alt: 'Glass jar streaked in orange and green, filled with foil-wrapped chocolates, red and pearl baubles at its rim and the lid leaning behind' },
    ],
    // What stands on this collection's shelf on the home page.
    shelf: ['merry-and-bright', 'monogram-box', 'cheers-to-christmas'],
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
const inSeason = (p) => !p.season || new Date() <= CHRISTMAS_ENDS

export const collections = catalogue.map((c) => {
  const pieces = c.pieces.filter(inSeason).map((p) => ({ ...p, photo: piecePhoto(p.slug) }))
  // Three to a shelf: the chosen ones that are in season, then the others.
  const chosen = (c.shelf ?? []).map((slug) => pieces.find((p) => p.slug === slug)).filter(Boolean)
  const shelf = [...chosen, ...pieces.filter((p) => !chosen.includes(p))].slice(0, 3)
  return { ...c, niche: nichePhoto(c.slug), pieces, shelf }
})

export function findCollection(slug) {
  return collections.find((c) => c.slug === slug)
}

export function findPiece(collectionSlug, pieceSlug) {
  const collection = findCollection(collectionSlug)
  if (!collection) return {}
  const index = collection.pieces.findIndex((p) => p.slug === pieceSlug)
  return { collection, piece: collection.pieces[index], index }
}
