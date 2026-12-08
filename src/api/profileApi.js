const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

async function fetchUsers(url) {
    const response = await fetch(`${url}`)

    if (!response.ok) {
        throw new Error("Profile unavailable")
    }

    return response.json()
}

export async function getProfileById(id) {

    const user = await fetchUsers(`${BASE_URL}/${id}`)

    return user
}