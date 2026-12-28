import type { Field } from 'payload'

// Section title in up to three parts, the middle one underlined; rendered by components/SplitTitle
export const splitTitleField: Field = {
  name: 'title',
  type: 'group',
  admin: { hideGutter: true },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'part1', type: 'text', label: 'Text', admin: { width: '34%' } },
        { name: 'part2', type: 'text', label: 'Underlined text', admin: { width: '33%' } },
        { name: 'part3', type: 'text', label: 'Text after', admin: { width: '33%' } },
      ],
    },
  ],
}
