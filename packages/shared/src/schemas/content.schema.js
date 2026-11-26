import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugSchema = z.string().regex(slugRegex, 'El slug debe ser kebab-case URL-friendly');

export const impactoCardSchema = z.object({
  slug: slugSchema,
  title: z.string().min(3),
  result: z.string().min(3),
  benefit: z.string().min(5),
  image: z.string().min(3),
  alt: z.string().min(10),
  linkHref: z.string().optional(),
  linkLabel: z.string().optional()
});

export const reconocimientoSchema = z.object({
  slug: slugSchema,
  year: z.string().regex(/^\d{4}$/),
  title: z.string().min(5),
  entity: z.string().min(3),
  achievement: z.string().min(5),
  howObtained: z.string().min(10),
  defaultOpen: z.boolean()
});

export const galeriaPhotoSchema = z.object({
  slug: slugSchema,
  title: z.string().min(5),
  album: z.string().min(3),
  date: z.string().min(4),
  location: z.string().min(3),
  credit: z.string().min(5),
  image: z.string().min(3),
  alt: z.string().min(10),
  featured: z.boolean().optional()
});

export const medioItemSchema = z.object({
  slug: slugSchema,
  title: z.string().min(3),
  category: z.string().min(3),
  mediaType: z.enum(['entrevista', 'nota']),
  outlet: z.string().min(2),
  date: z.string().min(4),
  ctaLabel: z.string().min(3),
  image: z.string().min(3),
  summary: z.string().min(15),
  body: z.string().min(30),
  featured: z.boolean().optional()
});
