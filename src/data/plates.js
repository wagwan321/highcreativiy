// The store-wall plates, generated from the approved comp (see each file's .json provenance sidecar).
// PNG masters are the fallback; WebP sizes are what browsers actually load.
import wallPng from '/assets/plates/wall.png'
import wall1920 from '/assets/plates/wall-1920.webp'
import wall3840 from '/assets/plates/wall-3840.webp'
import glassPng from '/assets/plates/glass-shelf.png'
import glass1920 from '/assets/plates/glass-shelf-1920.webp'
import glass3840 from '/assets/plates/glass-shelf-3840.webp'
import paintingsPng from '/assets/plates/niche-paintings.png'
import paintings420 from '/assets/plates/niche-paintings-420.webp'
import paintings840 from '/assets/plates/niche-paintings-840.webp'
import sculpturePng from '/assets/plates/niche-wall-sculpture.png'
import sculpture420 from '/assets/plates/niche-wall-sculpture-420.webp'
import sculpture840 from '/assets/plates/niche-wall-sculpture-840.webp'
import objectsPng from '/assets/plates/niche-art-objects.png'
import objects420 from '/assets/plates/niche-art-objects-420.webp'
import objects840 from '/assets/plates/niche-art-objects-840.webp'
import chocolatePng from '/assets/plates/niche-chocolate.png'
import chocolate420 from '/assets/plates/niche-chocolate-420.webp'
import chocolate840 from '/assets/plates/niche-chocolate-840.webp'
import faithPng from '/assets/plates/niche-faith.png'
import faith420 from '/assets/plates/niche-faith-420.webp'
import faith840 from '/assets/plates/niche-faith-840.webp'

const set = (png, small, large, smallW, largeW) => ({
  png,
  srcSet: `${small} ${smallW}w, ${large} ${largeW}w`,
})

export const wallPlate = set(wallPng, wall1920, wall3840, 1920, 3840)
export const glassPlate = set(glassPng, glass1920, glass3840, 1920, 3840)

export const nichePlates = {
  paintings: set(paintingsPng, paintings420, paintings840, 420, 840),
  'wall-sculpture': set(sculpturePng, sculpture420, sculpture840, 420, 840),
  'art-objects': set(objectsPng, objects420, objects840, 420, 840),
  chocolate: set(chocolatePng, chocolate420, chocolate840, 420, 840),
  'faith-and-keepsakes': set(faithPng, faith420, faith840, 420, 840),
}
