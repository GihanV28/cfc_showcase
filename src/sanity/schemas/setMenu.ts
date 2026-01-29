import { defineField, defineType } from 'sanity'

export const setMenu = defineType({
  name: 'setMenu',
  title: 'Set Menu',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Set Menu Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (LKR)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'image',
      title: 'Set Menu Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'includes',
      title: 'What\'s Included',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List items included in this set menu',
    }),
    defineField({
      name: 'locations',
      title: 'Available at Locations',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'location' }] }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'isAvailable',
      title: 'Is Available',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Set',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'name',
      price: 'price',
      media: 'image',
    },
    prepare({ title, price, media }) {
      return {
        title,
        subtitle: `LKR ${price}`,
        media,
      }
    },
  },
})
