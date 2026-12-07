import { z } from 'zod'

export const contactResponseSchema = z.object({
  id: z.union([z.string().min(1), z.number().int().nonnegative()]),
  fullName: z.string().min(2).max(80),
  email: z.string().max(254),
  phone: z.string().max(30),
  organization: z.string().max(100),
  createdAt: z.string().optional(),
})

export const contactsResponseSchema = z.array(contactResponseSchema)
