import axios from 'axios'

// calls to backend carry the token
export const backend = axios.create({baseURL: '/'})

export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) backend.defaults.headers.common['Authorization'] = `Bearer ${token}`
    else removeAccessTokenFromAuthHeader()
}

export function removeAccessTokenFromAuthHeader() {
    delete backend.defaults.headers.common['Authorization']
}
