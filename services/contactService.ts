import { publicApiClient } from '@/lib/api-client'

export interface ContactInput {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactResponse {
  data: {
    id: number
    name: string
    email: string
    subject: string
    message: string
    created_at: string
    updated_at: string
  }
  message: string
}

export const contactService = {
  submitContact: (data: ContactInput) => {
    const payload = {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    }

    return publicApiClient.post<ContactResponse>('/api/v1/contacts', payload)
  },
}
