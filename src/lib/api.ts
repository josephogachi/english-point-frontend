// Ensure this matches your local Laravel serving URL (e.g., http://127.0.0.1:8000)
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export async function fetchSuites() {
  const response = await fetch(`${API_BASE_URL}/suites`)
  if (!response.ok) {
    throw new Error('Failed to fetch suites data')
  }
  const json = await response.json()
  return json.data
}

export async function fetchSuiteBySlug(slug: string) {
  const response = await fetch(`${API_BASE_URL}/suites/${slug}`)
  if (!response.ok) {
    throw new Error(`Failed to fetch suite details for ${slug}`)
  }
  const json = await response.json()
  return json.data
}

export async function submitEnquiry(payload: any) {
  const response = await fetch(`${API_BASE_URL}/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('Form submission failed')
  }
  
  return response.json()
}