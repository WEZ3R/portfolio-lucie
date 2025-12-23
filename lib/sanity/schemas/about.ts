import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'about',
  title: 'À Propos',
  type: 'document',
  fields: [
    defineField({
      name: 'bioText',
      title: 'Texte de présentation',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'portraitImage',
      title: 'Photo portrait',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'skills',
      title: 'Compétences',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(3).max(5),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Section À Propos',
      };
    },
  },
});
