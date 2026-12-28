import type { Block } from 'payload'
import { splitTitleField } from '../fields/splitTitleField'

export const ProductTextSliderBlock: Block = {
  slug: 'productTextSlider',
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
    {
      name: 'background',
      type: 'select',
      defaultValue: 'none',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Light gray band', value: 'gray' },
      ],
    },
    { name: 'hero', type: 'upload', relationTo: 'media', label: 'Picture above the title' },
    { name: 'heroText', type: 'textarea', label: 'Picture caption' },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Slide', plural: 'Slides' },
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'content', type: 'textarea' },
      ],
    },
  ],
}
