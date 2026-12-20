import type { PhotoKey } from './assets'
import type { StageTone } from './types'

export const HERO = {
  eyebrow: 'Haute Joaillerie · Collection Lumière',
  titleLines: ['Light,', 'held forever.'],
  lead: 'Diamonds chosen one by one, set by hand, and made to be worn for a lifetime.',
  primaryCta: { label: 'Discover Lumière', href: '#collections' },
  secondaryCta: { label: 'Request a consultation' },
  /** Credit line for the hero film. */
  film: { index: 'N° 01', title: 'The salon', detail: 'Cluster ring, pendant, pear drops and rivière on silk' },
  meta: ['Haute Joaillerie', 'Scroll to discover', 'Consultations on request'],
} as const

export const STORY = {
  statement: [
    'Maison Éclat pursues a single obsession: ',
    { em: 'how light moves through a stone' },
    ', and how it lingers on the skin of the person who wears it.',
  ] as Array<string | { em: string }>,
  body: [
    'Our philosophy is restraint. A piece is finished when nothing more can be taken away: the setting retreats, the gold thins to a line, and the stone is left to do what only a diamond can.',
    'Each design begins as a drawing and a single stone, then is carved in wax, cast, and set stone by stone at the bench. We would rather make fewer things, and make them to outlast us.',
  ],
  signature: { name: 'Restraint', role: 'Our design philosophy' },
  stats: [
    { value: '4', label: 'Collections' },
    { value: '8', label: 'Pieces, each made to order' },
    { value: '57', label: 'Facets in every brilliant' },
    { value: '180h', label: 'At the bench, at most' },
  ],
} as const

export const DIAMOND = {
  title: ['Fifty-seven facets', 'of light'],
  intro: 'Each stone is selected by eye, under north light, before it is ever weighed. Only then is it graded against the Maison’s standard.',
  notes: [
    { label: 'Cut', value: 'Excellent', detail: '57 facets cut for maximum return of light.' },
    { label: 'Colour', value: 'D to F', detail: 'Exceptionally white, with no trace of warmth.' },
    { label: 'Clarity', value: 'VVS1+', detail: 'Inclusions invisible even under 10× magnification.' },
    { label: 'Carat', value: 'By eye', detail: 'Chosen for life and fire, never for weight alone.' },
  ],
} as const

export const CRAFT = {
  title: ['Made by hand,', 'slowly'],
  intro: 'Between the first sketch and the final polish lie up to one hundred and eighty hours, four pairs of hands and not a single shortcut.',
  steps: [
    {
      numeral: 'I',
      stage: 'Inspiration',
      name: 'Light on skin',
      hours: 'Weeks',
      text: 'Every collection begins with a person and an hour of the day: how a stone will sit at the collarbone as the light goes.',
      media: { kind: 'photo', image: 'modelLavender', focus: '50% 38%', alt: 'A woman in lavender silk wearing a pear diamond pendant' },
    },
    {
      numeral: 'II',
      stage: 'Design',
      name: 'Composition',
      hours: '42 hours',
      text: 'Stones are laid out on marble until a form appears, painted in gouache to scale, then carved in wax and cast in 18k gold.',
      media: { kind: 'photo', image: 'flatlay', focus: '50% 50%', alt: 'Diamond jewellery laid out on white marble beside lavender silk' },
    },
    {
      numeral: 'III',
      stage: 'Craftsmanship',
      name: 'The setting',
      hours: '96 hours',
      text: 'Under the loupe, each claw is raised and closed around its stone, one diamond at a time.',
      media: { kind: 'film' },
    },
    {
      numeral: 'IV',
      stage: 'The masterpiece',
      name: 'Polish and light',
      hours: '40 hours',
      text: 'Nine stages of polishing, finishing with a horsehair brush, until the metal disappears and only the light remains.',
      media: { kind: 'photo', image: 'solitaire', focus: '50% 45%', alt: 'The finished Lumière solitaire on a warm ivory ground' },
    },
  ],
  quote: 'A setting should disappear. If you notice the gold before the light, we have failed.',
  quoteBy: { name: 'The setter’s rule', role: 'A principle of the atelier' },
} as const

export const CAMPAIGN = {
  eyebrow: 'The signature campaign · 2027',
  title: 'Lumière',
  intro: 'Shot over one long summer evening, Lumière follows the last light of the day as it moves across stone, silk and skin.',
  quote: 'We didn’t light the jewellery. We waited for the light to find it.',
  quoteBy: 'Director of photography',
  film: { label: 'Lumière, the film', detail: 'Marble, silk and the last light of the day' },
  productIds: ['lumiere-solitaire', 'aube-pear-pendant', 'lumiere-studs'],
  cta: { label: 'Discover the collection', href: '#pieces' },
} as const

export type Look = {
  id: string
  title: string
  caption: string
  productId: string
  tone: StageTone
  ratio: '4/5' | '3/4' | '1/1' | '4/3'
  image: PhotoKey
  /** object-position focal point; crops are chosen so no frame is upscaled. */
  focus?: string
}

export const LOOKS: Look[] = [
  { id: 'look-01', title: 'Look 01', caption: 'Aube Pear Pendant, worn low over lavender silk', productId: 'aube-pear-pendant', tone: 'ivory', ratio: '4/5', image: 'modelLavender', focus: '50% 40%' },
  { id: 'look-02', title: 'Look 02', caption: 'Voile Guirlande, the drop at the throat', productId: 'voile-guirlande', tone: 'lavender-deep', ratio: '1/1', image: 'garlandNecklace', focus: '68% 70%' },
  { id: 'look-03', title: 'Look 03', caption: 'Nuit Pear Drops, hair swept back', productId: 'nuit-pear-drops', tone: 'plum', ratio: '4/5', image: 'modelPlum', focus: '50% 35%' },
  { id: 'look-04', title: 'Look 04', caption: 'The Lumière parure, laid out on marble', productId: 'lumiere-solitaire', tone: 'pearl', ratio: '3/4', image: 'flatlay' },
  { id: 'look-05', title: 'Look 05', caption: 'Aube Cluster Ring, on the plinth at dusk', productId: 'aube-cluster-ring', tone: 'lavender', ratio: '3/4', image: 'pearClusterRing', focus: '50% 55%' },
  { id: 'look-06', title: 'Look 06', caption: 'Voile Rivière, every link articulated', productId: 'voile-riviere', tone: 'ivory-deep', ratio: '4/3', image: 'tennisBracelet', focus: '50% 50%' },
]

export const NEWSLETTER = {
  title: ['Letters from', 'the Maison'],
  intro: 'Four letters a year: new collections, invitations, and the occasional story from the bench.',
  consent: 'Preview only: this sign-up is not yet connected to a mailing list.',
  success: 'Thank you. This preview isn’t connected to a mailing list yet, so your address was not stored or sent.',
} as const

/** Footer navigation. Every entry leads somewhere real on this site. */
export type FooterLink = { label: string; href: `#${string}` } | { label: string; action: 'consult' | 'wishlist' | 'bag' }
export const FOOTER_LINKS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'The Maison',
    links: [
      { label: 'Our story', href: '#maison' },
      { label: 'Craftsmanship', href: '#atelier' },
      { label: 'The presentation', href: '#presentation' },
      { label: 'The Éclat Journal', href: '#journal' },
    ],
  },
  {
    title: 'The pieces',
    links: [
      { label: 'Collections', href: '#collections' },
      { label: 'All eight pieces', href: '#pieces' },
      { label: 'Lookbook', href: '#lookbook' },
      { label: 'Jewellery care', href: '#care' },
    ],
  },
  {
    title: 'Client care',
    links: [
      { label: 'Request a consultation', action: 'consult' },
      { label: 'Your wishlist', action: 'wishlist' },
      { label: 'Your bag', action: 'bag' },
    ],
  },
]

/** General care guidance for fine jewellery set with diamonds. Advice only, not a service promise. */
export const CARE = {
  title: 'Caring for your pieces',
  intro: 'Diamonds are hard, but settings and gold are not. A few habits keep a piece as it was made.',
  points: [
    { title: 'Last on, first off', text: 'Put jewellery on after perfume, creams and hairspray, and take it off before sport, swimming or work with your hands.' },
    { title: 'Clean gently', text: 'Lukewarm water, a drop of mild soap and a soft brush, then dry with a lint-free cloth. No ultrasonic cleaners or harsh chemicals at home.' },
    { title: 'Store apart', text: 'Keep each piece in its own compartment so diamonds cannot scratch gold or one another.' },
    { title: 'Have the claws checked', text: 'Ask a jeweller to look over claws and clasps from time to time; it is the simplest way to keep a stone secure.' },
  ],
} as const

/** The packaging story, told from the photographs. Presentation, not a list of inclusions. */
export const PRESENTATION = {
  eyebrow: 'The presentation',
  title: ['Opened as carefully', 'as it was made'],
  intro: 'The moment a box is opened is part of the piece. Ours is designed to be quiet, so that the first thing you see is the light.',
  chapters: [
    {
      id: 'box',
      title: 'The box',
      text: 'Ivory board with a fine grain, the Maison’s name pressed in gold, and a lid that lifts slowly rather than snapping open.',
      image: 'packagingClosed',
      focus: '50% 55%',
    },
    {
      id: 'ribbon',
      title: 'The ribbon',
      text: 'A single length of lavender satin, tied by hand in a flat bow: the colour of the house, and the only ornament on the box.',
      image: 'packagingClosed',
      focus: '55% 32%',
    },
    {
      id: 'reveal',
      title: 'The reveal',
      text: 'Inside, lavender suede and a gold-edged tray hold the piece still, presented the way it is meant to be worn.',
      image: 'packagingOpen',
      focus: '50% 55%',
    },
    {
      id: 'correspondence',
      title: 'The correspondence',
      text: 'Deckle-edged cards bordered in gold and envelopes sealed with the Maison’s emblem, for the words that go with a gift.',
      image: 'stationery',
      focus: '50% 50%',
    },
  ] satisfies { id: string; title: string; text: string; image: PhotoKey; focus: string }[],
} as const

/** The Éclat Journal. Topics only: no article is published yet, so each is marked as forthcoming. */
export type JournalEntry = {
  id: string
  topic: string
  title: string
  summary: string
  image: PhotoKey
  focus?: string
  /** Set `href` and status 'published' when an article exists. */
  status: 'forthcoming' | 'published'
  href?: string
}
export const JOURNAL = {
  title: 'The Éclat Journal',
  intro: 'Notes on stones, hands and light. The Journal is being written: the subjects below are what it will cover.',
  entries: [
    { id: 'diamonds', topic: 'Diamond education', title: 'How to read a diamond', summary: 'Cut, colour, clarity and carat, and why the eye matters more than the certificate.', image: 'solitaire', focus: '50% 45%', status: 'forthcoming' },
    { id: 'craft', topic: 'Craftsmanship', title: 'At the setting bench', summary: 'From gouache drawing to the last claw: the stages of making a piece by hand.', image: 'atelierBench', focus: '45% 50%', status: 'forthcoming' },
    { id: 'care', topic: 'Jewellery care', title: 'Keeping the light', summary: 'Cleaning, storing and checking your pieces so they stay as they were made.', image: 'packagingOpen', focus: '50% 55%', status: 'forthcoming' },
    { id: 'styling', topic: 'Styling', title: 'Wearing light', summary: 'Necklines, layering and when a single stone is enough.', image: 'modelLavender', focus: '50% 38%', status: 'forthcoming' },
    { id: 'collections', topic: 'Collection stories', title: 'Lumière, Aube, Voile, Nuit', summary: 'The idea behind each collection, told through its signature piece.', image: 'flatlay', focus: '50% 50%', status: 'forthcoming' },
  ] satisfies JournalEntry[],
} as const

/** The closing chapter: the salon, the consultation, the last word. */
export const SALON = {
  eyebrow: 'The salon',
  title: ['A quiet room,', 'and time'],
  text: 'Ivory walls, soft light, and pieces brought out one at a time. A consultation is a conversation: about a stone, a gold, an occasion, or simply what suits you.',
  cta: 'Request a consultation',
  closing: ['Light,', 'held forever.'],
  closingText: 'Fewer pieces, made slowly, to be worn for a lifetime and then passed on.',
} as const

export const CONSULT = {
  title: 'Request a consultation',
  intro: 'Tell us what you have in mind. A member of the Maison will reply by the method you prefer.',
  methods: [
    { id: 'email', label: 'Email' },
    { id: 'phone', label: 'Telephone' },
    { id: 'video', label: 'Video call' },
  ],
  /** Shown when no endpoint is configured (VITE_CONSULTATION_ENDPOINT). */
  unconnected: 'This form is a front-end preview and is not yet connected to the Maison, so nothing has been sent. Your request is shown below so nothing is lost.',
  sent: 'Thank you. Your request has been sent and the Maison will reply by your preferred method.',
} as const

/** What a product page may say about ordering. There is no commerce backend. */
export const ORDERING = {
  title: 'Ordering',
  text: 'Online checkout is not available yet. To order this piece, or to ask about sizing, delivery or returns, request a consultation and the Maison will reply personally.',
} as const
