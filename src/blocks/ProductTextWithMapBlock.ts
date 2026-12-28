import type { Block } from 'payload'
import { buttonsField } from '../fields/buttonsField'

export const ProductTextWithMapBlock: Block = {
  slug: 'productTextWithMap',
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
    { name: 'bigMap', type: 'checkbox', label: 'Full-page map' },
    {
      name: 'content',
      type: 'richText',
      admin: { description: 'Text next to the map. A full-page map without text shows the data order form instead.' },
    },
    buttonsField,
  ],
}
