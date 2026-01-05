export interface User {
  id: number
  fullName: string | null
  email: string
  avatar: string | null
}

export interface AuthResponse {
  message: string
  user: User
  token: string
}