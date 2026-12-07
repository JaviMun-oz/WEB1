import assert from 'node:assert/strict'
import test from 'node:test'
import { parseContactsResponse, parseCreatedContactResponse } from '../src/services/contactService.js'
import { registrationSchema } from '../src/schemas/registrationSchema.js'
import { phoneCountries } from '../src/data/phoneCountries.js'

const validContactResponse = {
  id: 'contact-1',
  fullName: 'Alex Morgan',
  email: 'alex@example.com',
  phone: '+34612345678',
  organization: 'Example Studio',
  createdAt: '2026-12-07T10:00:00.000Z',
}

test('phone country options include Spain and France calling codes', () => {
  assert.deepEqual(
    phoneCountries.find(({ countryCode }) => countryCode === 'ES'),
    { countryCode: 'ES', name: 'Spain', callingCode: '34' },
  )
  assert.deepEqual(
    phoneCountries.find(({ countryCode }) => countryCode === 'FR'),
    { countryCode: 'FR', name: 'France', callingCode: '33' },
  )
})

test('registration validates and combines the selected country calling code', () => {
  const result = registrationSchema.safeParse({
    fullName: ' Alex Morgan ',
    email: '',
    phone: '612 345 678',
    phoneCountry: 'ES',
    organization: '',
  })

  assert.equal(result.success, true)
  assert.equal(result.data.fullName, 'Alex Morgan')
  assert.equal(result.data.phone, '+34612345678')
  assert.equal('phoneCountry' in result.data, false)
})

test('registration validates a number using the selected country', () => {
  const validFrenchNumber = registrationSchema.safeParse({
    fullName: 'Jamie Lee',
    email: '',
    phone: '06 12 34 56 78',
    phoneCountry: 'FR',
    organization: '',
  })
  const invalidSpanishNumber = registrationSchema.safeParse({
    fullName: 'Jamie Lee',
    email: '',
    phone: '12345',
    phoneCountry: 'ES',
    organization: '',
  })

  assert.equal(validFrenchNumber.success, true)
  assert.equal(validFrenchNumber.data.phone, '+33612345678')
  assert.equal(invalidSpanishNumber.success, false)
})

test('a contact can use email without a phone number', () => {
  const result = registrationSchema.safeParse({
    fullName: 'Sam Rivera',
    email: 'sam@example.com',
    phone: '',
    phoneCountry: 'ES',
    organization: '',
  })

  assert.equal(result.success, true)
  assert.equal(result.data.phone, '')
})

test('response parsers accept valid contact data', () => {
  assert.deepEqual(parseContactsResponse([validContactResponse]), [validContactResponse])
  assert.deepEqual(parseCreatedContactResponse(validContactResponse), validContactResponse)
})

test('response parser detects corrupt API contact data with a safe error', () => {
  assert.throws(
    () => parseContactsResponse([{ ...validContactResponse, fullName: 42 }]),
    /returned invalid contact data/i,
  )
  assert.throws(
    () => parseCreatedContactResponse({ ...validContactResponse, id: null }),
    /returned invalid contact data after saving/i,
  )
})
