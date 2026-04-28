export const api = {
  async get(endpoint: string) {
    const response = await fetch(`/api/proxy?path=${encodeURIComponent(endpoint)}`)
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    return response.json()
  },

  async post(endpoint: string, data: any) {
    const response = await fetch(`/api/proxy?path=${encodeURIComponent(endpoint)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    return response.json()
  },

  async put(endpoint: string, data: any) {
    const response = await fetch(`/api/proxy?path=${encodeURIComponent(endpoint)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    return response.json()
  },

  async delete(endpoint: string) {
    const response = await fetch(`/api/proxy?path=${encodeURIComponent(endpoint)}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    return response.json()
  },
}
