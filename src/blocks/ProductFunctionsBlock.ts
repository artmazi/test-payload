import type { Block } from 'payload'
import { splitTitleField } from '../fields/splitTitleField'

export const ProductFunctionsBlock: Block = {
  slug: 'productFunctions',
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
      labels: { singular: 'Step', plural: 'Steps' },
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'content', type: 'textarea' },
        { name: 'picture', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
