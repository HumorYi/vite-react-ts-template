export type loginRes = {
  token: string
}

export interface User {
  id: number
  name: string
  role?: string
  routes?: Record<string, any>[]
}
