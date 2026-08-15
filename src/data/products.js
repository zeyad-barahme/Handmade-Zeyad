import ceramicMug from '../assets/images/ceramic_mug.png'
import potteryVases from '../assets/images/handmade_pottery_vases.png'
import beadedBracelet from '../assets/images/beaded_bracelet.png'
import bohoEarrings from '../assets/images/boho_earrings.png'
import macrameWallHanging from '../assets/images/macrame_wall_hanging.png'
import embroideredTote from '../assets/images/embroidered_tote_bag.png'
import deerToy from '../assets/images/handmade_deer_toy.png'
import teddyBear from '../assets/images/knitted_teddy_bear.png'
import soyCandle from '../assets/images/soy_candle.png'
import phoneStand from '../assets/images/wooden_phone_stand.png'
import treeArt from '../assets/images/wooden_tree_art.png'
import lifestyleVase from '../assets/images/lifestyle_vase_scene.png'

export const categories = [
  { id: 'pottery', name: 'Pottery & Ceramics', image: ceramicMug },
  { id: 'jewelry', name: 'Jewelry', image: beadedBracelet },
  { id: 'home-decor', name: 'Home Decor', image: macrameWallHanging },
  { id: 'toys', name: 'Toys & Softies', image: teddyBear },
  { id: 'wood', name: 'Woodwork', image: phoneStand },
  { id: 'textiles', name: 'Textiles & Bags', image: embroideredTote },
]

export const products = [
  {
    id: 'ceramic-mug',
    name: 'Hand Thrown Ceramic Mug — Ivory Speckle',
    category: 'pottery',
    price: 28.0,
    compareAt: 34.0,
    rating: 4.8,
    reviews: 132,
    image: ceramicMug,
    gallery: [ceramicMug, potteryVases, ceramicMug],
    material: 'Stoneware clay',
    tags: ['new'],
    description:
      'A cozy, weighty mug thrown by hand on the wheel, glazed in warm ivory with an exposed speckled clay rim. Microwave and dishwasher safe. Each piece is one of a kind and may vary slightly in color and shape.',
  },
  {
    id: 'pottery-vase-set',
    name: 'Ribbed Stoneware Vase Duo',
    category: 'pottery',
    price: 46.0,
    rating: 4.9,
    reviews: 87,
    image: potteryVases,
    gallery: [potteryVases, ceramicMug],
    material: 'Stoneware clay',
    tags: ['sale'],
    description:
      'A pair of ribbed stoneware vases in a soft matte finish, perfect for dried stems or fresh cuttings. Sold as a set of two sizes for layered styling on a shelf or table.',
  },
  {
    id: 'lifestyle-vase',
    name: 'Rustic Pitcher Vase — Speckled Cream',
    category: 'pottery',
    price: 39.0,
    rating: 4.7,
    reviews: 54,
    image: lifestyleVase,
    gallery: [lifestyleVase, potteryVases],
    material: 'Stoneware clay',
    tags: [],
    description: 'A charming pitcher-style vase with a soft speckled glaze, handle included, great for a rustic tablescape.',
  },
  {
    id: 'beaded-bracelet',
    name: 'Sunstone Bead Bracelet',
    category: 'jewelry',
    price: 18.0,
    rating: 4.6,
    reviews: 61,
    image: beadedBracelet,
    gallery: [beadedBracelet, bohoEarrings],
    material: 'Natural stone beads, brass charm',
    tags: ['new'],
    description:
      'Strung by hand from natural sunstone beads with a brass charm accent. Stretch fit for a comfortable, adjustable wear.',
  },
  {
    id: 'boho-earrings',
    name: 'Boho Macrame Fringe Earrings',
    category: 'jewelry',
    price: 22.0,
    rating: 4.9,
    reviews: 40,
    image: bohoEarrings,
    gallery: [bohoEarrings, macrameWallHanging],
    material: 'Cotton cord, turquoise bead, brass hooks',
    tags: ['sale'],
    compareAt: 27.0,
    description:
      'Hand-knotted macrame fringe earrings finished with a turquoise-hued bead. Lightweight brass ear hooks for everyday comfort.',
  },
  {
    id: 'macrame-wall-hanging',
    name: 'Woven Wall Hanging — Natural Cotton',
    category: 'home-decor',
    price: 52.0,
    rating: 4.8,
    reviews: 76,
    image: macrameWallHanging,
    gallery: [macrameWallHanging],
    material: 'Cotton cord, wood dowel',
    tags: [],
    description:
      'A hand-knotted macrame wall hanging in undyed cotton cord on a natural wood dowel, ready to hang with the included string.',
  },
  {
    id: 'wooden-tree-clock',
    name: 'Carved Tree Wall Clock',
    category: 'wood',
    price: 58.0,
    rating: 4.7,
    reviews: 29,
    image: treeArt,
    gallery: [treeArt, phoneStand],
    material: 'Solid oak',
    tags: ['new'],
    description:
      'A silent-sweep wall clock hand-carved from solid oak with a tree motif. Requires one AA battery, not included.',
  },
  {
    id: 'wooden-phone-stand',
    name: 'Leaf-Etched Wooden Phone Stand',
    category: 'wood',
    price: 19.0,
    rating: 4.5,
    reviews: 48,
    image: phoneStand,
    gallery: [phoneStand],
    material: 'Solid oak',
    tags: [],
    description: 'A compact, laser-etched wooden phone stand for the desk or nightstand, fits most phones with a case on.',
  },
  {
    id: 'knitted-teddy-bear',
    name: 'Hand Knit Teddy Bear',
    category: 'toys',
    price: 32.0,
    rating: 4.9,
    reviews: 95,
    image: teddyBear,
    gallery: [teddyBear, deerToy],
    material: 'Cotton yarn, polyfill',
    tags: ['sale'],
    compareAt: 38.0,
    description:
      'A soft, huggable teddy bear knit by hand from cotton yarn with a plush polyfill stuffing. Safe for kids 3 and up.',
  },
  {
    id: 'handmade-deer-toy',
    name: 'Plush Deer Toy — Antler Detail',
    category: 'toys',
    price: 30.0,
    rating: 4.8,
    reviews: 33,
    image: deerToy,
    gallery: [deerToy, teddyBear],
    material: 'Cotton yarn, polyfill',
    tags: ['new'],
    description: 'An adorable plush deer with hand-stitched antlers and a soft knit body, a sweet nursery companion.',
  },
  {
    id: 'soy-candle',
    name: 'Kraft Tin Soy Candle — Sandalwood',
    category: 'home-decor',
    price: 24.0,
    rating: 4.6,
    reviews: 58,
    image: soyCandle,
    gallery: [soyCandle],
    material: '100% soy wax, cotton wick',
    tags: [],
    description:
      'Hand poured soy candle in a reusable kraft tin with a bamboo lid, scented with warm sandalwood and cedar notes. 40+ hour burn time.',
  },
  {
    id: 'embroidered-tote',
    name: 'Embroidered Floral Tote Bag',
    category: 'textiles',
    price: 34.0,
    rating: 4.7,
    reviews: 44,
    image: embroideredTote,
    gallery: [embroideredTote],
    material: 'Cotton canvas, leather handles',
    tags: ['new'],
    description:
      'A sturdy canvas tote with hand embroidered florals and vegetable-tanned leather handles, roomy enough for daily errands.',
  },
]

export function getProductById(id) {
  return products.find((p) => p.id === id)
}

export function getRelatedProducts(product, count = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, count)
}
