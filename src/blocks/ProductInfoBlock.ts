import type { Block } from 'payload'
import { buttonsField } from '../fields/buttonsField'

export const ProductInfoBlock: Block = {
  slug: 'productInfo',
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
    { name: 'title', type: 'text' },
    { name: 'sub_title', type: 'text', label: 'Subtitle' },
    { name: 'text', type: 'richText' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    buttonsField,
  ],
}
