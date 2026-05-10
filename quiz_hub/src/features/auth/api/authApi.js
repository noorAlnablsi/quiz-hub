import { apiClient } from '../../../app/config/axios'

export const loginRequest = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials)
  return data
}

export const registerInstitutionRequest = async ({
  name,
  type,
  country,
  city,
  email,
  password,
  phone,
  responsible_person_name,
  short_description,
  official_website_domain,
  institutional_email,
  year_of_establishment,
  social_links,
  logo,
  official_document,
}) => {
  const formData = new FormData()

  if (logo) formData.append('logo', logo)
  if (official_document) formData.append('official_document', official_document)

  const { data } = await apiClient.post('/auth/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    params: {
      name,
      type,
      country,
      city,
      email,
      password,
      phone,
      responsible_person_name,
      short_description,
      official_website_domain,
      institutional_email,
      year_of_establishment,
      social_links,
    },
  })

  return data
}
