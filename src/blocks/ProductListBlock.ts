import type { Block } from 'payload'
import { splitTitleField } from '../fields/splitTitleField'

export const ProductListBlock: Block = {
  slug: 'productList',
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
      name: 'items',
      type: 'array',
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'name', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Items with a picture also appear in the carousel.' } },
      ],
    },
    { name: 'video', type: 'text', label: 'Video URL' },
  ],
}
