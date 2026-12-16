export default {
  name: 'about',
  title: 'About Page',
  type: 'document',

  initialValue: {
    title: 'Sobre',
  },

  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      description: 'Background photograph displayed on the About page.',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{type: 'block'}],
    },
    {
      name: 'contentEN',
      title: 'Content ENG',
      type: 'array',
      of: [{type: 'block'}],
    },
  ],
}
