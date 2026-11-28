import { z } from 'zod'

const optionalEmail = z.string()
  .trim()
  .max(254, { error: 'Email must be 254 characters or fewer.' })
  .email({ error: 'Enter a valid email address.' })
  .or(z.literal(''))

const optionalPhone = z.string()
  .trim()
  .pipe(z.union([
    z.literal(''),
    z.string()
      .min(7, { error: 'Phone number must be at least 7 characters.' })
      .max(24, { error: 'Phone number must be 24 characters or fewer.' })
      .regex(/^[+]?[-\d\s().]+$/, { error: 'Use only digits and common phone number characters.' }),
  ]))

export const registrationSchema = z.object({
  fullName: z.string()
    .trim()
    .min(2, { error: 'Name must be at least 2 characters.' })
    .max(80, { error: 'Name must be 80 characters or fewer.' }),
  email: optionalEmail,
  phone: optionalPhone,
  organization: z.string()
    .trim()
    .max(100, { error: 'Organization must be 100 characters or fewer.' }),
}).superRefine((contact, context) => {
  if (!contact.email && !contact.phone) {
    context.addIssue({
      code: 'custom',
      path: ['email'],
      message: 'Add an email address or phone number so you can reach this contact.',
    })
  }
})
