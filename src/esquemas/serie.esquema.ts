import { z } from 'zod'

z.config(z.locales.es())

export const GENEROS = [
  'Acción',
  'Aventura',
  'Comedia',
  'Drama',
  'Terror',
  'Ciencia ficción',
] as const

export const esquemaSerie = z.object({
  title: z.string().trim().min(1, 'El título es obligatorio.'),
  genre: z.enum(GENEROS),
  seasons: z.number().int().positive(),
  available: z.boolean().optional(),
})

export type SerieEntrada = z.infer<typeof esquemaSerie>
