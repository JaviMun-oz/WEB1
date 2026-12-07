import { getCountryCallingCode, isValidPhoneNumber, parsePhoneNumber } from 'libphonenumber-js'
import { z } from 'zod'
import { phoneCountryCodes } from '../data/phoneCountries.js'

export const registrationSchema = z.object({
  fullName: z.string()
    .trim()
    .min(2, { error: 'Name must be at least 2 characters.' })
    .max(80, { error: 'Name must be 80 characters or fewer.' }),
  email: z.string()
    .trim()
    .max(254, { error: 'Email must be 254 characters or fewer.' })
    .email({ error: 'Enter a valid email address.' })
    .or(z.literal('')),
  phone: z.string()
    .trim()
    .max(30, { error: 'Phone number must be 30 characters or fewer.' }),
  phoneCountry: z.string().refine((countryCode) => phoneCountryCodes.has(countryCode), {
    error: 'Choose a country from the list.',
  }),
  organization: z.string()
    .trim()
    .max(100, { error: 'Organization must be 100 characters or fewer.' }),
}).superRefine((contact, context) => {
  const phone = contact.phone.trim()
  const supportedCountry = phoneCountryCodes.has(contact.phoneCountry)

  if (phone) {
    if (!/^[\d\s().-]+$/.test(phone)) {
      context.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Enter the national number without a country prefix.',
      })
    } else if (supportedCountry && !isValidPhoneNumber(phone, contact.phoneCountry)) {
      context.addIssue({
        code: 'custom',
        path: ['phone'],
        message: `Enter a valid ${contact.phoneCountry} phone number.`,
      })
    }
  }

  if (!contact.email && !phone) {
    context.addIssue({
      code: 'custom',
      path: ['email'],
      message: 'Add an email address or phone number so you can reach this contact.',
    })
  }
}).transform(({ phone, phoneCountry, ...contact }) => {
  const parsedPhone = phone.trim() ? parsePhoneNumber(phone.trim(), phoneCountry) : null

  return {
    ...contact,
    phone: parsedPhone
      ? `+${getCountryCallingCode(phoneCountry)}${parsedPhone.nationalNumber}`
      : '',
  }
})
