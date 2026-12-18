/** Builder palette: icon + group + hint for each block, and ready-made section patterns. */
export type Meta = { icon: string; group: 'Basic' | 'Media' | 'Layout' | 'Sections'; hint: string }

export const META: Record<string, Meta> = {
  heading: { icon: 'H', group: 'Basic', hint: 'Section heading with optional text' },
  text: { icon: '¶', group: 'Basic', hint: 'Paragraphs of text' },
  button: { icon: '▭', group: 'Basic', hint: 'One or more buttons' },
  quote: { icon: '❝', group: 'Basic', hint: 'Pull quote' },
  image: { icon: '🖼', group: 'Media', hint: 'A single image' },
  gallery: { icon: '▦', group: 'Media', hint: 'Grid of images' },
  video: { icon: '▶', group: 'Media', hint: 'YouTube, Vimeo or mp4' },
  columns: { icon: '▥', group: 'Layout', hint: '2–4 side-by-side columns' },
  spacer: { icon: '↕', group: 'Layout', hint: 'Empty vertical space' },
  divider: { icon: '―', group: 'Layout', hint: 'Line between parts' },
  hero: { icon: '★', group: 'Sections', hint: 'Big intro with image and buttons' },
  richText: { icon: '✎', group: 'Sections', hint: 'Rich text editor block' },
  imageText: { icon: '◧', group: 'Sections', hint: 'Text beside an image' },
  featureGrid: { icon: '⊞', group: 'Sections', hint: 'Grid of feature cards' },
  steps: { icon: '①', group: 'Sections', hint: 'Numbered process steps' },
  tabs: { icon: '⌸', group: 'Sections', hint: 'Tabbed content' },
  faq: { icon: '?', group: 'Sections', hint: 'Questions and answers' },
  testimonials: { icon: '☺', group: 'Sections', hint: 'Customer quotes' },
  pricing: { icon: '$', group: 'Sections', hint: 'Pricing plans' },
  cta: { icon: '➜', group: 'Sections', hint: 'Call-to-action band' },
  postFeed: { icon: '☰', group: 'Sections', hint: 'Latest posts / guides' },
  contactForm: { icon: '✉', group: 'Sections', hint: 'Contact form with details' },
  html: { icon: '</>', group: 'Sections', hint: 'Custom HTML + CSS' },
}
export const GROUPS = ['Basic', 'Media', 'Layout', 'Sections'] as const

const link = (label: string, url: string) => ({ type: 'custom', url, label, newTab: false })
type P = { type: string; props?: Record<string, any> }
export type Pattern = { id: string; name: string; description: string; blocks: P[] }

export const PATTERNS: Pattern[] = [
  {
    id: 'intro', name: 'Intro', description: 'Heading, a paragraph and a button',
    blocks: [
      { type: 'heading', props: { text: 'Welcome to our page', level: 'h2', subtext: 'A short line that explains what this page is about.' } },
      { type: 'text', props: { text: 'Write a few sentences here. Tell visitors who you help and how.' } },
      { type: 'button', props: { buttons: [{ link: link('Get started', '/contact-us/'), style: 'primary' }] } },
    ],
  },
  {
    id: 'hero', name: 'Hero', description: 'Big headline with two buttons',
    blocks: [{ type: 'hero', props: { eyebrow: 'New', heading: 'A headline that earns the click', subheading: 'One or two sentences that support it.', align: 'center', buttons: [{ link: link('Get started', '/contact-us/'), style: 'primary' }, { link: link('Learn more', '#more'), style: 'secondary' }] } }],
  },
  {
    id: 'features', name: 'Three features', description: 'Heading and three columns',
    blocks: [
      { type: 'heading', props: { text: 'Why choose us', level: 'h2' } },
      { type: 'columns', props: { columns: [{ heading: 'Fast', text: 'Describe the first benefit in a sentence or two.' }, { heading: 'Simple', text: 'Describe the second benefit in a sentence or two.' }, { heading: 'Reliable', text: 'Describe the third benefit in a sentence or two.' }] } },
    ],
  },
  {
    id: 'image-text', name: 'Image + text', description: 'Text beside a picture',
    blocks: [{ type: 'imageText', props: { heading: 'Tell your story', body: 'Explain what you do and why it matters.', imagePosition: 'right', bullets: [{ text: 'First point' }, { text: 'Second point' }] } }],
  },
  {
    id: 'steps', name: 'How it works', description: 'Three numbered steps',
    blocks: [{ type: 'steps', props: { heading: 'How it works', steps: [{ title: 'Tell us what you need', content: 'Share a few details.' }, { title: 'We build it', content: 'We do the work.' }, { title: 'You launch', content: 'Go live with confidence.' }] } }],
  },
  {
    id: 'faq', name: 'FAQ', description: 'Common questions',
    blocks: [{ type: 'faq', props: { heading: 'Frequently asked questions', items: [{ question: 'What is this?', answer: 'A short, clear answer.' }, { question: 'How much does it cost?', answer: 'Explain pricing or link to it.' }] } }],
  },
  {
    id: 'cta', name: 'Call to action', description: 'Closing band with one button',
    blocks: [{ type: 'cta', props: { heading: 'Ready to get started?', text: 'Talk to us today.', tone: 'dark', cta: link('Contact us', '/contact-us/') } }],
  },
  {
    id: 'gallery', name: 'Gallery', description: 'Heading and image grid',
    blocks: [{ type: 'heading', props: { text: 'Gallery', level: 'h2' } }, { type: 'gallery', props: { columns: '3', images: [] } }],
  },
]
