import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../auth/sesion'
import { API_URL, pedirApi } from '../api/cliente'
import { useFetch } from '../hooks/useFetch'
import type { Serie } from '../tipos/api'

function DetalleSerie() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { sesion } = useAuth()
  const { data, cargando, error, reintentar } = useFetch<Serie>(`${API_URL}/series/${id}`)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState<string | null>(null)

  async function eliminar() {
    if (!id || !sesion || !window.confirm('¿Querés eliminar esta serie?')) return
    setEliminando(true)
    setErrorEliminar(null)
    try {
      await pedirApi<void>(`/series/${id}`, { method: 'DELETE', token: sesion.token })
      navigate('/')
    } catch (e) {
      setErrorEliminar(e instanceof Error ? e.message : 'No se pudo eliminar la serie.')
    } finally {
      setEliminando(false)
    }
  }

  return (
    <article className="detalle">
      <Link to="/">← Volver al catálogo</Link>
      {cargando && <p>Cargando detalle...</p>}
      {error && (
        <p>
          {error}{' '}
          <button type="button" onClick={reintentar}>Reintentar</button>
        </p>
      )}
      {data && !cargando && !error && (
        <>
          <h2>{data.title}</h2>
          <p>{data.genre} · {data.seasons} temporadas</p>
          <p>{data.available ? 'Disponible' : 'No disponible'}</p>
          {sesion && (
            <div className="acciones">
              <Link to={`/series/${data.id}/editar`}>Editar</Link>
              <button type="button" disabled={eliminando} onClick={eliminar}>
                {eliminando ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          )}
          {errorEliminar && <p className="error">{errorEliminar}</p>}
        </>
      )}
    </article>
  )
}

export default DetalleSerie
