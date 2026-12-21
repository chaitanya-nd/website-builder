import type { Block, Field } from 'payload'
import { linkField } from '@/fields/link'

const cta = (name = 'cta'): Field => linkField({ name })

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imageUrl', type: 'text', label: 'Image URL (until storage)' },
    { name: 'align', type: 'select', defaultValue: 'left', options: ['left', 'center'] },
    { name: 'buttons', type: 'array', maxRows: 3, fields: [cta('link'), { name: 'style', type: 'select', defaultValue: 'primary', options: ['primary', 'secondary'] }] },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [
    { name: 'content', type: 'richText', required: true },
    { name: 'width', type: 'select', defaultValue: 'narrow', options: ['narrow', 'wide'] },
  ],
}

export const ImageText: Block = {
  slug: 'imageText',
  interfaceName: 'ImageTextBlock',
  labels: { singular: 'Image + text', plural: 'Image + text' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'imagePosition', type: 'select', defaultValue: 'right', options: ['left', 'right'] },
    { name: 'bullets', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    cta(),
  ],
}

export const FeatureGrid: Block = {
  slug: 'featureGrid',
  interfaceName: 'FeatureGridBlock',
  labels: { singular: 'Feature grid', plural: 'Feature grids' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    { name: 'subheading', type: 'textarea' },
    { name: 'columns', type: 'select', defaultValue: '3', options: ['2', '3', '4'] },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'content', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
      ],
    },
  ],
}

export const Steps: Block = {
  slug: 'steps',
  interfaceName: 'StepsBlock',
  labels: { singular: 'Steps / process', plural: 'Steps' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'subheading', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'content', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

export const TabsBlock: Block = {
  slug: 'tabs',
  interfaceName: 'TabsBlock',
  labels: { singular: 'Tabs (e.g. fashion categories)', plural: 'Tabs' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'tabs',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'heading', type: 'text' },
        { name: 'content', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        cta(),
      ],
    },
  ],
}

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: { singular: 'FAQ accordion', plural: 'FAQ accordions' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', defaultValue: 'Frequently asked questions' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'quote', type: 'textarea', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  labels: { singular: 'Pricing plans', plural: 'Pricing plans' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'subheading', type: 'textarea' },
    {
      name: 'plans',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'price', type: 'text', required: true },
        { name: 'period', type: 'text', defaultValue: '/month' },
        { name: 'description', type: 'textarea' },
        { name: 'highlighted', type: 'checkbox' },
        { name: 'features', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
        cta(),
      ],
    },
  ],
}

export const CTA: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    cta(),
    { name: 'tone', type: 'select', defaultValue: 'dark', options: ['dark', 'light', 'brand'] },
  ],
}

export const PostFeed: Block = {
  slug: 'postFeed',
  interfaceName: 'PostFeedBlock',
  labels: { singular: 'Content feed', plural: 'Content feeds' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'posts',
      options: [
        { label: 'Blog posts', value: 'posts' },
        { label: 'Guides', value: 'guides' },
        { label: 'Case studies', value: 'cases' },
        { label: 'Product updates', value: 'updates' },
        { label: 'Reviews', value: 'reviews' },
      ],
    },
    { name: 'limit', type: 'number', defaultValue: 9, min: 1, max: 60 },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      admin: { description: 'Blog posts only. Leave empty for all.', condition: (_, s) => s?.source === 'posts' },
    },
    { name: 'paginate', type: 'checkbox', defaultValue: true, label: 'Show pagination (?page=N)' },
  ],
}

export const ContactBlock: Block = {
  slug: 'contactForm',
  interfaceName: 'ContactFormBlock',
  labels: { singular: 'Contact form', plural: 'Contact forms' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'text', type: 'textarea' },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    {
      name: 'details',
      type: 'array',
      labels: { singular: 'Contact detail', plural: 'Contact details' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}

export const HtmlBlock: Block = {
  slug: 'html',
  interfaceName: 'HtmlBlock',
  labels: { singular: 'Custom HTML', plural: 'Custom HTML' },
  fields: [
    { name: 'label', type: 'text', admin: { description: 'Internal name (e.g. the old ACF field).' } },
    { name: 'html', type: 'code', required: true, admin: { language: 'html' } },
    { name: 'css', type: 'code', admin: { language: 'css', description: 'Optional. Applies only to this section (selectors are scoped automatically).' } },
  ],
}


// ---------- Basic elements (WordPress / RWP style) ----------
export const HeadingBlock: Block = {
  slug: 'heading',
  interfaceName: 'HeadingBlock',
  labels: { singular: 'Heading', plural: 'Headings' },
  fields: [
    { name: 'text', type: 'text', required: true },
    { name: 'level', type: 'select', defaultValue: 'h2', options: ['h2', 'h3', 'h4'], admin: { description: 'The page already has one H1 (its title).' } },
    { name: 'subtext', type: 'textarea', label: 'Text under the heading' },
  ],
}

export const TextBlock: Block = {
  slug: 'text',
  interfaceName: 'TextBlock',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [{ name: 'text', type: 'textarea', required: true, admin: { description: 'Plain text. A blank line starts a new paragraph.' } }],
}

export const ImageBlock: Block = {
  slug: 'image',
  interfaceName: 'ImageBlock',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'imageUrl', type: 'text', label: 'Image URL (if not from the library)' },
    { name: 'alt', type: 'text', label: 'Alt text' },
    { name: 'caption', type: 'text' },
    { name: 'href', type: 'text', label: 'Link (optional)' },
    { name: 'rounded', type: 'checkbox', defaultValue: true },
  ],
}

export const ButtonBlock: Block = {
  slug: 'button',
  interfaceName: 'ButtonBlock',
  labels: { singular: 'Buttons', plural: 'Buttons' },
  fields: [
    { name: 'buttons', type: 'array', minRows: 1, maxRows: 4, fields: [cta('link'), { name: 'style', type: 'select', defaultValue: 'primary', options: ['primary', 'secondary'] }] },
  ],
}

export const QuoteBlock: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: { singular: 'Quote', plural: 'Quotes' },
  fields: [
    { name: 'text', type: 'textarea', required: true },
    { name: 'cite', type: 'text', label: 'Who said it' },
  ],
}

export const SpacerBlock: Block = {
  slug: 'spacer',
  interfaceName: 'SpacerBlock',
  labels: { singular: 'Spacer', plural: 'Spacers' },
  fields: [{ name: 'height', type: 'number', defaultValue: 48, min: 8, max: 400, admin: { description: 'Height in pixels.' } }],
}

export const DividerBlock: Block = {
  slug: 'divider',
  interfaceName: 'DividerBlock',
  labels: { singular: 'Divider', plural: 'Dividers' },
  fields: [{ name: 'look', type: 'select', defaultValue: 'line', options: ['line', 'dots'] }],
}

export const GalleryBlock: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Gallery', plural: 'Galleries' },
  fields: [
    { name: 'columns', type: 'select', defaultValue: '3', options: ['2', '3', '4'] },
    { name: 'images', type: 'array', fields: [{ name: 'image', type: 'upload', relationTo: 'media' }, { name: 'imageUrl', type: 'text' }, { name: 'alt', type: 'text' }] },
  ],
}

export const VideoBlock: Block = {
  slug: 'video',
  interfaceName: 'VideoBlock',
  labels: { singular: 'Video', plural: 'Videos' },
  fields: [
    { name: 'url', type: 'text', required: true, admin: { description: 'A YouTube or Vimeo link, or a direct https .mp4 link.' } },
    { name: 'caption', type: 'text' },
  ],
}

export const ColumnsBlock: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Columns', plural: 'Columns' },
  fields: [
    {
      name: 'columns',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'imageUrl', type: 'text' },
        { name: 'heading', type: 'text' },
        { name: 'text', type: 'textarea' },
        cta('link'),
      ],
    },
  ],
}

/** Shared "Style" tab: spacing, colours, alignment, width, visibility. Added to every block. */
export const styleGroup: Field = {
  name: 'style',
  type: 'group',
  label: 'Style',
  admin: { hideGutter: true },
  fields: [
    // layout
    { name: 'paddingTop', type: 'number', min: 0, max: 400, label: 'Space above (px)' },
    { name: 'paddingBottom', type: 'number', min: 0, max: 400, label: 'Space below (px)' },
    { name: 'paddingLeft', type: 'number', min: 0, max: 400, label: 'Space left (px)' },
    { name: 'paddingRight', type: 'number', min: 0, max: 400, label: 'Space right (px)' },
    { name: 'marginTop', type: 'number', min: -200, max: 400, label: 'Outside space above (px)' },
    { name: 'marginBottom', type: 'number', min: -200, max: 400, label: 'Outside space below (px)' },
    { name: 'minHeight', type: 'number', min: 0, max: 1600, label: 'Minimum height (px)' },
    { name: 'align', type: 'select', options: ['left', 'center', 'right'] },
    { name: 'width', type: 'select', options: ['narrow', 'normal', 'wide', 'full'] },
    // background
    { name: 'background', type: 'text', label: 'Background colour', admin: { description: 'e.g. #101828 or a gradient' } },
    { name: 'bgImage', type: 'text', label: 'Background image' },
    { name: 'bgSize', type: 'select', options: ['cover', 'contain', 'auto'] },
    { name: 'bgPosition', type: 'select', options: ['center', 'top', 'bottom', 'left', 'right'] },
    { name: 'bgFixed', type: 'checkbox', label: 'Fixed background (parallax)' },
    { name: 'overlay', type: 'text', label: 'Image overlay colour' },
    { name: 'overlayOpacity', type: 'number', min: 0, max: 100, label: 'Overlay strength (%)' },
    // typography
    { name: 'textColor', type: 'text', label: 'Text colour' },
    { name: 'fontSize', type: 'number', min: 8, max: 120, label: 'Text size (px)' },
    { name: 'fontWeight', type: 'select', options: ['300', '400', '500', '600', '700', '800'] },
    { name: 'lineHeight', type: 'number', min: 0.8, max: 3, label: 'Line height' },
    { name: 'letterSpacing', type: 'number', min: -5, max: 20, label: 'Letter spacing (px)' },
    { name: 'textTransform', type: 'select', options: ['none', 'uppercase', 'lowercase', 'capitalize'] },
    // border & shadow
    { name: 'borderWidth', type: 'number', min: 0, max: 20, label: 'Border width (px)' },
    { name: 'borderStyle', type: 'select', options: ['solid', 'dashed', 'dotted'] },
    { name: 'borderColor', type: 'text', label: 'Border colour' },
    { name: 'radius', type: 'number', min: 0, max: 200, label: 'Rounded corners (px)' },
    { name: 'shadow', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl'] },
    // effects
    { name: 'opacity', type: 'number', min: 0, max: 100, label: 'Opacity (%)' },
    { name: 'animation', type: 'select', options: ['none', 'fade', 'slide-up', 'slide-left', 'slide-right', 'zoom'], label: 'Entrance animation' },
    { name: 'animDelay', type: 'number', min: 0, max: 3000, label: 'Animation delay (ms)' },
    // visibility + advanced
    { name: 'hideMobile', type: 'checkbox', label: 'Hide on phones' },
    { name: 'hideTablet', type: 'checkbox', label: 'Hide on tablets' },
    { name: 'hideDesktop', type: 'checkbox', label: 'Hide on desktop' },
    { name: 'cssClass', type: 'text', label: 'Extra CSS class' },
    { name: 'anchor', type: 'text', label: 'Anchor id (for #links)' },
    { name: 'customCss', type: 'textarea', label: 'Custom CSS', admin: { description: 'Rules apply to this section only. Use "&" for the section itself.' } },
  ],
}

const sectionBlocks: Block[] = [
  Hero, RichTextBlock, ImageText, FeatureGrid, Steps, TabsBlock, FAQBlock,
  Testimonials, Pricing, CTA, PostFeed, ContactBlock, HtmlBlock,
]
const elementBlocks: Block[] = [
  HeadingBlock, TextBlock, ImageBlock, ButtonBlock, QuoteBlock, SpacerBlock, DividerBlock, GalleryBlock, VideoBlock, ColumnsBlock,
]

/** Every block gets the shared Style group. Elements come first so they lead the "Add" list. */
export const pageBlocks: Block[] = [...elementBlocks, ...sectionBlocks].map((b) => ({ ...b, fields: [...b.fields, styleGroup] }))
