export type Serie = {
  id: number
  title: string
  genre: string
  seasons: number
  available: boolean
  createdAt: string
}

export type SerieEntrada = {
  title: string
  genre: string
  seasons: number
  available?: boolean
}

export type ListaApi<T> = {
  total: number
  items: T[]
}
