import type { Block } from 'payload'
import { splitTitleField } from '../fields/splitTitleField'

export const ProductIntegrationSliderBlock: Block = {
  slug: 'productIntegrationSlider',
  fields: [
    {
      name: 'hideBlock',
      type: 'checkbox',
      label: 'Hide this block on the website',
      defaultValue: false,
      admin: {
        description: 'If checked, this block will not be rendered on the frontend.',
      },
    },
    splitTitleField,
    { name: 'content', type: 'richText' },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Slide', plural: 'Slides' },
      fields: [
        { name: 'title', type: 'richText' },
        { name: 'picture', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'screenshots',
      type: 'checkbox',
      label: 'Pictures are screenshots',
      admin: { description: 'Centers the pictures on the band instead of letting them stick out at the bottom.' },
    },
  ],
}
