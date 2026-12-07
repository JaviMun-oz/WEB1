import { contactResponseSchema, contactsResponseSchema } from '../schemas/contactResponseSchema.js'

const CONTACTS_RESOURCE = 'contacts'

function getApiUrl() {
  const apiUrl = import.meta.env?.VITE_API_URL?.trim().replace(/\/+$/, '')

  if (!apiUrl || apiUrl.includes('YOUR_PROJECT_ID')) {
    throw new Error('Configure VITE_API_URL in your local .env file before using contacts.')
  }

  return apiUrl
}

async function requestContactsApi(options = {}) {
  const url = `${getApiUrl()}/${CONTACTS_RESOURCE}`
  let response

  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Could not reach the contacts service. Check your connection and API URL.')
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('The contacts resource was not found. Check your MockAPI URL and resource name.')
    }

    throw new Error(`The contacts service returned an error (${response.status}). Please try again.`)
  }

  try {
    return await response.json()
  } catch {
    throw new Error('The contacts service returned an unreadable response.')
  }
}

export function parseContactsResponse(responseData) {
  const result = contactsResponseSchema.safeParse(responseData)

  if (!result.success) {
    throw new Error('The contacts service returned invalid contact data. Try refreshing the list.')
  }

  return result.data
}

export function parseCreatedContactResponse(responseData) {
  const result = contactResponseSchema.safeParse(responseData)
  if (!result.success) {
    throw new Error('The contacts service returned invalid contact data after saving.')
  }

  return result.data
}

export async function getContacts() {
  return parseContactsResponse(await requestContactsApi())
}

export async function createContact(contact) {
  const createdContact = await requestContactsApi({
    method: 'POST',
    body: JSON.stringify(contact),
  })

  return parseCreatedContactResponse(createdContact)
}
