import type { Block } from 'payload'
import { linkFields } from '../fields/linkFields'

// Stack of text / text+picture rows from infra3dcom's ProductPageSections/TextWithPicture
export const ProductTextWithPictureBlock: Block = {
  slug: 'productTextWithPicture',
  labels: { singular: 'Text with Picture', plural: 'Text with Pictures' },
  // Thumbnail in the admin "Add Content" drawer
  imageURL: '/blocks/text-with-picture.webp',
  imageAltText: 'Rows of text next to pictures, with plain text rows between',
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
      name: 'background',
      type: 'select',
      defaultValue: 'none',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Light gray band', value: 'gray' },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      labels: { singular: 'Row', plural: 'Rows' },
      admin: { components: { RowLabel: '/src/components/admin/ArrayRowLabel' } },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'layout',
              type: 'select',
              required: true,
              defaultValue: 'text',
              options: [
                { label: 'Text only', value: 'text' },
                { label: 'Text left, picture right', value: 'textLeft' },
                { label: 'Text left (tinted box), picture right', value: 'textLeftBg' },
                { label: 'Picture left, text right', value: 'textRight' },
                { label: 'Picture left, text right (tinted box)', value: 'textRightBg' },
              ],
              admin: { width: '50%' },
            },
            {
              name: 'textStyle',
              type: 'select',
              required: true,
              defaultValue: 'body',
              options: [
                { label: 'Section title (centered)', value: 'sectionTitle' },
                { label: 'Section title (centered, blue)', value: 'sectionTitleBlue' },
                { label: 'Large heading (bold = blue)', value: 'heading' },
                { label: 'Subheading', value: 'subheading' },
                { label: 'Body text', value: 'body' },
              ],
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'split',
          type: 'select',
          label: 'Text / picture width',
          defaultValue: 'even',
          options: [
            { label: 'Equal (50 / 50)', value: 'even' },
            { label: 'Wider text (60 / 40)', value: 'text60' },
            { label: 'Wider picture (40 / 60)', value: 'picture60' },
          ],
          admin: {
            description: 'Desktop only; on phones the picture sits above the text.',
            condition: (_, sibling) => sibling?.layout && sibling.layout !== 'text',
          },
        },
        { name: 'title', type: 'text', admin: { description: 'Optional subheading above the text.' } },
        { name: 'content', type: 'richText', required: true },
        {
          name: 'button',
          type: 'group',
          admin: { hideGutter: true, description: 'Optional. External links open in a new tab.' },
          // Existing buttons keep their keys (label, link) and open as URL links
          fields: linkFields({ nameField: 'label', nameLabel: 'Button label', urlField: 'link', optional: true }),
        },
        {
          name: 'picture',
          type: 'upload',
          relationTo: 'media',
          admin: { condition: (_, sibling) => sibling?.layout && sibling.layout !== 'text' },
        },
      ],
    },
    { name: 'text', type: 'richText', label: 'Centered note below', admin: { description: 'Optional.' } },
  ],
}
