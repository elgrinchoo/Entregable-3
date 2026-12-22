export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

type Opciones = {
  method?: string
  body?: unknown
  token?: string
}

export async function pedirApi<T>(ruta: string, opciones: Opciones = {}): Promise<T> {
  const headers = new Headers()
  if (opciones.body !== undefined) headers.set('Content-Type', 'application/json')
  if (opciones.token) headers.set('Authorization', `Bearer ${opciones.token}`)

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method: opciones.method ?? 'GET',
    headers,
    body: opciones.body === undefined ? undefined : JSON.stringify(opciones.body),
  })

  if (respuesta.status === 204) return undefined as T

  const cuerpo: unknown = await respuesta.json().catch(() => null)
  if (!respuesta.ok) {
    const mensaje =
      typeof cuerpo === 'object' && cuerpo !== null && 'error' in cuerpo &&
      typeof cuerpo.error === 'string'
        ? cuerpo.error
        : `La API respondió ${respuesta.status}`
    throw new Error(mensaje)
  }

  return cuerpo as T
}
