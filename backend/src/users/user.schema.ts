import { z } from 'zod'

export const UserSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  age: z.number().min(18, 'Umur minimal 18'),
})

export type UserDto = z.infer<typeof UserSchema>