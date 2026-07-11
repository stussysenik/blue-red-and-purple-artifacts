// Single source of truth for all page content. Every string and price is
// copied verbatim from the approved mockup
// (openspec/changes/smac-concept-site/reference/smac-concept.html) — S'MAC's
// own copy, no invention. Images resolve to responsive AVIF/WebP/JPEG picture
// sets at build time via vite-imagetools.

// Mosaic tiles carry a 1440 width so the same <picture> serves both the small
// grid tile (sizes cap at ~50vw) and the full-bleed lightbox (sizes 90vw) — one
// source set, the browser picks the right rung. See Lightbox.svelte + Mosaic.
import heroImg from './assets/hero.jpg?w=720;1440&format=avif;webp;jpg&quality=72&as=picture'
import tile4Cheese from './assets/g1.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import tileSampler from './assets/g5.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import tileByo from './assets/storefront.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import tileScratch from './assets/dish1.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import tileAlpine from './assets/g3.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import tileStorefront from './assets/dish3.jpg?w=480;960;1440&format=avif;webp;jpg&quality=72&as=picture'
import visitImg from './assets/g2.jpg?w=720;1440&format=avif;webp;jpg&quality=72&as=picture'
// The S'MAC skillet mark — the gray studio-shot backdrop keyed out to alpha, so
// it sits clean on the paper nav. Vector-crisp at every rung the nav needs.
import logoImg from './assets/logo.png?w=120;240;360&format=webp;png&quality=90&as=picture'

export type Picture = ImagetoolsPicture

export const logo = logoImg

export const links = {
  order: 'https://www.toasttab.com/s-mac-east-village',
  maps: 'https://maps.google.com/?cid=4414900324774735478',
  tel: 'tel:+12123587912',
  instagram: 'https://www.instagram.com/eatsmac/',
  facebook: 'https://www.facebook.com/eatsmac/',
  catering: 'https://www.eatsmac.com/catering/',
  giftcards: 'https://www.toasttab.com/s-mac-east-village/giftcards',
} as const

// The studio name shown in the concept ribbon + footer credit. Task 5.2:
// replace this placeholder with the real studio name before the deploy is
// shared externally — the labeling is non-negotiable per showcase-deploy.
export const studio = 'BLUE RED + PURPLE'

export const ribbonText = {
  before: 'Concept by ',
  after: '',
}

// Footer credit — studio name leads, then the word "Concept" (per direction:
// studio comes before concept), then the rights line for S'MAC's own content.
export const footerCredit = {
  before: 'Designed by ',
  after: "Photos by ©S'MAC NYC",
}

export const hero = {
  image: heroImg,
  alt: "A golden-baked skillet of S'MAC mac and cheese, spoon pulling melted cheddar",
  label: 'Est. 2006 · East Village, NYC',
  headline: 'Macaroni & cheese, elevated to a meal',
  cta: 'Order pickup & delivery',
} as const

export type MosaicTile = {
  image: Picture
  alt: string
  caption: string
  span?: 'tall' | 'wide'
}

export const mosaic: MosaicTile[] = [
  {
    image: tile4Cheese,
    alt: 'Cheese pull from a cast-iron skillet of mac and cheese',
    caption: '4 Cheese',
    span: 'tall',
  },
  {
    image: tileSampler,
    alt: 'Five cast-iron skillets of different mac and cheese varieties on a wooden table',
    caption: 'The Sampler',
    span: 'wide',
  },
  {
    image: tileByo,
    alt: 'Cast-iron skillet of baked mac and cheese with shredded cheddar and vegetables',
    caption: 'Build your own',
  },
  {
    image: tileScratch,
    alt: 'Cook slicing fresh carrots and cauliflower on a green cutting board',
    caption: 'Scratch, daily',
  },
  {
    image: tileAlpine,
    alt: 'Close-up of a fork in baked mac and cheese with bacon',
    caption: 'Alpine',
    span: 'tall',
  },
  {
    image: tileStorefront,
    alt: "Guests at S'MAC's bright orange East Village storefront",
    caption: '197 1st Avenue',
    span: 'wide',
  },
]

export const statement = {
  quote: '“Nothing is processed and nothing is pre-cooked.”',
  label: 'Scratch cooking in small batches — since 2006',
} as const

export const menu = {
  heading: 'The Twelve',
  label: 'Nosh · Major Munch · Mongo · Partay!',
  note: '* no animal rennet · gluten-free, low-carb & multi-grain elbows · full vegan line',
} as const

export type MenuItem = {
  name: string
  star?: boolean
  ingredients: string
  price: string
}

export const macs: MenuItem[] = [
  { name: 'All-American', star: true, ingredients: 'American & Cheddar', price: '$7.45' },
  { name: '4 Cheese', ingredients: 'Cheddar, Muenster, Gruyère, Pecorino', price: '$8.95' },
  { name: 'Cheeseburger', star: true, ingredients: 'Cheddar, American, ground beef', price: '$8.95' },
  { name: 'Napoletana', ingredients: 'Mozzarella, roasted tomatoes, basil', price: '$10.25' },
  { name: 'Mediterranean', ingredients: 'Goat cheese, spinach, kalamata olives', price: '$10.25' },
  { name: 'Garden Lite', ingredients: 'Lite cheddar, cauliflower, broccoli', price: '$10.25' },
  { name: 'Cajun', ingredients: 'Pepper jack, andouille sausage', price: '$10.25' },
  { name: 'Masala', star: true, ingredients: 'Blended with Indian spices', price: '$10.25' },
  { name: 'Buffalo Chicken', star: true, ingredients: 'Chicken, buffalo sauce, blue cheese', price: '$10.25' },
  { name: 'Alpine', ingredients: 'Gruyère with slab bacon', price: '$11.20' },
  { name: 'La Mancha', ingredients: 'Manchego, fennel, onions', price: '$11.20' },
  { name: 'Parisienne', ingredients: 'Brie, figs, shiitake, rosemary', price: '$11.20' },
]

// NYC subway wayfinding: real MTA bullet colors so the line marks read instantly
// to any New Yorker. L = Canarsie (light slate #A7A9AC), 6 = Lexington Local
// (green #00A65C). `subway` stays as the plain-text accessible label.
export type SubwayLine = { line: string; color: string; stop: string }

export const visit = {
  image: visitImg,
  alt: "S'MAC's glowing orange corner at 1st Avenue and E 12th Street at dusk",
  heading: 'Open daily 11am–11pm',
  subway: 'L to 1st Ave · 6 to Astor Pl',
  subwayLines: [
    { line: 'L', color: '#A7A9AC', stop: '1st Ave' },
    { line: '6', color: '#00A65C', stop: 'Astor Pl' },
  ] as SubwayLine[],
  address: '197 1st Avenue, New York, NY 10003',
  phoneDisplay: '212-358-7912',
  cta: 'Order pickup & delivery',
} as const
