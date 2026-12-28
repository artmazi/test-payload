import type { Block, Field } from 'payload'
import { buttonsField } from '../fields/buttonsField'
import { linkFields } from '../fields/linkFields'

// Shared by both card rows. Existing items keep their keys (title, link) and open as URL links.
const itemFields: Field[] = [
  ...linkFields({ nameField: 'title', nameLabel: 'Name', urlField: 'link' }),
  { name: 'text', type: 'text', label: 'Description' },
  {
    type: 'row',
    fields: [
      { name: 'leftText', type: 'text', label: 'Tag', admin: { description: 'e.g. Street' } },
      { name: 'rightText', type: 'text', label: 'Highlighted tag', admin: { description: 'e.g. Neu' } },
    ],
  },
  { name: 'icon', type: 'upload', relationTo: 'media' },
]

export const HomeApplicationsBlock: Block = {
  slug: 'homeApplications',
  labels: { singular: 'Applications', plural: 'Applications' },
  // Thumbnail in the admin "Add Content" drawer
  imageURL: '/blocks/home-applications.webp',
  imageAltText: 'Application cards with tags and a banner',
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
    { name: 'text', type: 'textarea', label: 'Description' },
    {
      name: 'items',
      type: 'array',
      admin: { components: { RowLabel: '/src/components/admin/MenuRowLabel' } },
      fields: itemFields,
    },
    {
      name: 'items2',
      type: 'array',
      label: 'Items (second row)',
      admin: { components: { RowLabel: '/src/components/admin/MenuRowLabel' } },
      fields: itemFields,
    },
    { name: 'contentTitle', type: 'textarea' },
    { name: 'contentText', type: 'textarea' },
    { name: 'contentBg', type: 'upload', relationTo: 'media' },
    {
      ...buttonsField,
      label: 'Content buttons',
      hooks: {
        afterRead: [
          // Blocks saved before this array kept two fixed buttons (the hidden legacy fields below).
          // Show them as rows; the next save stores them here and clears the legacy fields.
          ({ value, siblingData }) => {
            if (value?.length) return value
            return [
              { title: siblingData?.contentButton, url: siblingData?.contentButtonLink, style: 'primary' },
              { title: siblingData?.button2, url: siblingData?.button2Link, style: 'secondary' },
            ]
              .filter((b) => b.title)
              .map((b) => ({ ...b, type: 'custom' }))
          },
        ],
      },
    },
    // Legacy fixed buttons: kept in the schema only because the database adapter drops unknown keys on read,
    // which would hide them from the hook above. Cleared on save. shortcut: delete once every Applications block has been re-saved.
    ...['contentButton', 'contentButtonLink', 'button2', 'button2Link'].map((name) => ({
      name,
      type: 'text' as const,
      admin: { hidden: true },
      hooks: { beforeChange: [() => null] },
    })),
  ],
}
