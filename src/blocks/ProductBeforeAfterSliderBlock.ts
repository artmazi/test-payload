import type { Block } from 'payload'

export const ProductBeforeAfterSliderBlock: Block = {
  slug: 'productBeforeAfterSlider',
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
    {
      name: 'content',
      type: 'array',
      label: 'Comparisons',
      labels: { singular: 'Comparison', plural: 'Comparisons' },
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'text', type: 'textarea' },
        { name: 'picBefore', type: 'upload', relationTo: 'media', label: 'Picture before' },
        { name: 'picAfter', type: 'upload', relationTo: 'media', label: 'Picture after' },
      ],
    },
  ],
}
