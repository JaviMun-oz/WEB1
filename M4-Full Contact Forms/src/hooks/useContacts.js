import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createContact, getContacts } from '../services/contactService.js'

export const contactKeys = {
  all: ['contacts'],
  list: () => [...contactKeys.all, 'list'],
}

export function useContacts() {
  return useQuery({
    queryKey: contactKeys.list(),
    queryFn: getContacts,
  })
}

export function createContactMutationOptions(queryClient) {
  return {
    mutationFn: createContact,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: contactKeys.all }),
  }
}

export function useCreateContact() {
  const queryClient = useQueryClient()
  return useMutation(createContactMutationOptions(queryClient))
}
