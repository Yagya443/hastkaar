// All client-facing facts live here. Replace every TODO with what Bharat confirms.
export const brand = {
  name: 'Hastkaar',
  tagline: 'Handwoven textiles',
  phone: 'TODO: phone number',
  whatsapp: '', // digits only with country code, e.g. 919876543210. Leave empty to hide the button.
  email: 'TODO: email address',
  location: 'TODO: town and state',
  // Create a free form at formspree.io and paste its URL here, e.g. https://formspree.io/f/abcdwxyz
  // If empty, the form opens the visitor's email app instead.
  formEndpoint: '',
}

export const dyes = [
  { name: 'Indigo', local: 'Nil', color: 'var(--indigo)', tilt: -1.2 },
  { name: 'Madder', local: 'Manjishtha', color: 'var(--madder)', tilt: 0.8 },
  { name: 'Turmeric', local: 'Haldi', color: 'var(--turmeric)', tilt: 1.4 },
  { name: 'Charcoal', local: 'Kasim', color: 'var(--charcoal)', tilt: -0.6 },
]

// TODO: replace with what Hastkaar actually makes. Add photos in /public/images and set `image`.
export const products = [
  { name: 'Sarees', note: 'Length, border and weave details to be added.', ratio: '3 / 4', image: '' },
  { name: 'Stoles and scarves', note: 'Sizes and yarn to be added.', ratio: '1 / 1', image: '' },
  { name: 'Fabric by the metre', note: 'Widths and yarn count to be added.', ratio: '4 / 3', image: '' },
  { name: 'Home textiles', note: 'Items to be added.', ratio: '3 / 4', image: '' },
]

// A real sequence, so numbering is meaningful. Edit wording with Bharat.
export const steps = [
  ['Choosing the yarn', 'Cotton, silk or wool is selected for the piece and checked for evenness.'],
  ['Dyeing', 'Skeins are dyed in small lots so colour can be matched across a run.'],
  ['Setting up the loom', 'Warp threads are measured, wound and threaded by hand before weaving begins.'],
  ['Weaving', 'The weaver passes the shuttle thread by thread. A saree can take days; a stole, less.'],
  ['Finishing', 'Fringes are knotted, the cloth is washed, pressed and inspected.'],
]

export const orderTypes = ['Single piece', 'Custom design', 'Bulk or wholesale', 'Something else']
