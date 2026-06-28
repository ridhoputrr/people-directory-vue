const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

function formatUser(user) {
  const [firstName, ...lastName] = user.name.split(' ')

  return {
    id: user.id,
    first_name: firstName,
    last_name: lastName.join(' ') || '',
    email: user.email,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`,
  }
}

export const userApi = {
  async list() {
    const res = await fetch(BASE_URL)
    if (!res.ok) throw new Error(`Request gagal dengan status ${res.status}`)

    const users = await res.json()

    return {
      data: users.map(formatUser),
      page: 1,
      total_pages: 1,
    }
  },

  async getById(id) {
    const res = await fetch(`${BASE_URL}/${id}`)
    if (!res.ok) throw new Error(`Request gagal dengan status ${res.status}`)

    const user = await res.json()

    return {
      data: formatUser(user),
    }
  },

  async create(payload) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) throw new Error(`Request gagal dengan status ${res.status}`)
    return res.json()
  },

  async update(id, payload) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) throw new Error(`Request gagal dengan status ${res.status}`)
    return res.json()
  },

  async remove(id) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    })

    if (!res.ok) throw new Error(`Request gagal dengan status ${res.status}`)
    return true
  },
}