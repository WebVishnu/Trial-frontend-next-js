const BACKEND_API_URL = "http://localhost:8000/api"

export const api = async (endpoint: string, method = "GET", body?: any, token?: string) => {
    const res = await fetch(`${BACKEND_API_URL}${endpoint}`, {
        method, headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` })
        },
        body: body ? JSON.stringify(body) : undefined
    })
    return res.json()
}