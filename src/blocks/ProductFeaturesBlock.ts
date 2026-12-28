import type { Block } from 'payload'
import { splitTitleField } from '../fields/splitTitleField'

export const ProductFeaturesBlock: Block = {
  slug: 'productFeatures',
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
      labels: { singular: 'Feature', plural: 'Features' },
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'content', type: 'richText' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'newTag', type: 'checkbox', label: 'Show the "NEW" tag' },
      ],
    },
    { name: 'center', type: 'checkbox', label: 'Centered, wider pictures' },
    { name: 'fitImage', type: 'checkbox', label: 'Show pictures uncropped' },
  ],
}
