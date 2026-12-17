// The store's prices, in US dollars. Type the number after the colon: 'painting-1': 120,
// A price in words works too, between quotes: 'monogram-box': 'From $45',
// A piece left at null shows no price, and its button asks for it on WhatsApp instead.
export const prices = {
  // Paintings
  'painting-1': null, // woman in a red dress under a street lamp
  'painting-2': null, // dancing woman with a blue umbrella
  'painting-3': null, // cubist portrait print
  // Wall sculpture
  'layered-faces': null, // painted metal faces
  'wall-sculpture-2': null, // relief with gold calligraphy
  // Art objects
  'art-object-1': null, // red vase with ridges
  'art-object-2': null, // black sculpture with two spheres
  'tic-tac-toe': null, // tic-tac-toe game
  // Chocolate
  'chocolate-1': null, // orange speckled domes
  'monogram-box': null, // slate gift box
  'chocolate-3': null, // long orange sleeve box
  'merry-and-bright': null, // glass bowl, red bauble
  'cheers-to-christmas': null, // white bowl, bottle and tree
  'starlit-and-sweet': null, // pink faceted bowl, star
  'jewel-of-the-table': null, // turquoise and amber bowl
  'wrapped-with-a-bow': null, // glass handbag with a tree
  'festive-to-the-brim': null, // orange and green glass jar
  // Faith & keepsakes
  'baptism-souvenirs': null, // white plaque with gold relief
  'keepsake-2': null, // white Holy Family figurines
  'keepsake-3': null, // ivory ribbed candles
}

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })

export function priceOf(slug) {
  const price = prices[slug]
  if (price === null || price === undefined || price === '') return null
  return typeof price === 'number' ? dollars.format(price) : price
}
