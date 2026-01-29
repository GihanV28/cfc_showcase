import { defineField, defineType } from 'sanity'

export const partyPackage = defineType({
  name: 'partyPackage',
  title: 'Party Package',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Package Name',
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
      title: 'Package Image',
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
      name: 'guestRange',
      title: 'Guest Range',
      type: 'string',
      description: 'E.g., "25-30 guests" or "50-60 guests"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'includes',
      title: 'What\'s Included',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List items included in this package',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Price Low-High',
      name: 'priceAsc',
      by: [{ field: 'price', direction: 'asc' }],
    },
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      price: 'price',
      guestRange: 'guestRange',
      media: 'image',
    },
    prepare({ title, price, guestRange, media }) {
      return {
        title,
        subtitle: `LKR ${price?.toLocaleString()} • ${guestRange || ''}`,
        media,
      }
    },
  },
})
