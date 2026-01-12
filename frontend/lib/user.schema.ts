import { z } from 'zod'

export const UserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Nama wajib diisi')
    .min(3, 'Nama minimal 3 karakter'),

  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi')
    .email('Email tidak valid'),

  age: z
    .coerce
    .number()
    .min(18, 'Umur minimal 18'),
})

export type UserDTO = z.infer<typeof UserSchema>