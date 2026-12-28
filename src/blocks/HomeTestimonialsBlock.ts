import type { Block } from 'payload'

export const HomeTestimonialsBlock: Block = {
  slug: 'homeTestimonials',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  // Thumbnail in the admin "Add Content" drawer
  imageURL: '/blocks/home-testimonials.webp',
  imageAltText: 'Customer testimonials carousel',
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
    {
      name: 'testimonials',
      type: 'array',
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        { name: 'name', type: 'text' },
        { name: 'description', type: 'text', label: 'Role' },
        { name: 'text', type: 'textarea' },
        { name: 'img', type: 'upload', relationTo: 'media', label: 'Photo' },
      ],
    },
    { name: 'slidePerView', type: 'number', label: 'Testimonials per view (desktop)', defaultValue: 3, min: 1, max: 4 },
  ],
}
