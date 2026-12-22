import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../auth/sesion'
import { API_URL, pedirApi } from '../api/cliente'
import { useFetch } from '../hooks/useFetch'
import { GENEROS, esquemaSerie, type SerieEntrada } from '../esquemas/serie.esquema'
import type { Serie } from '../tipos/api'

function EditarSerie() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { sesion } = useAuth()
  const { data, cargando, error } = useFetch<Serie>(`${API_URL}/series/${id}`)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SerieEntrada>({ resolver: zodResolver(esquemaSerie) })

  useEffect(() => {
    if (data) {
      reset({ title: data.title, genre: data.genre as SerieEntrada['genre'], seasons: data.seasons, available: data.available })
    }
  }, [data, reset])

  async function guardar(datos: SerieEntrada) {
    if (!id) return
    try {
      await pedirApi<Serie>(`/series/${id}`, { method: 'PUT', body: datos, token: sesion?.token })
      navigate(`/series/${id}`)
    } catch (e) {
      setError('root.servidor', { message: e instanceof Error ? e.message : 'No se pudo actualizar.' })
    }
  }

  if (cargando) return <p>Cargando serie...</p>
  if (error || !data) return <section className="seccion"><p>{error ?? 'No se encontró la serie.'}</p><Link to="/">Volver al catálogo</Link></section>

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(guardar)} noValidate>
      <h2>Editar serie</h2>
      <label>
        Título
        <input {...register('title')} />
      </label>
      {errors.title && <p className="error">{errors.title.message}</p>}
      <label>
        Género
        <select {...register('genre')}>
          {GENEROS.map((genero) => <option key={genero} value={genero}>{genero}</option>)}
        </select>
      </label>
      {errors.genre && <p className="error">{errors.genre.message}</p>}
      <label>
        Temporadas
        <input type="number" min="1" {...register('seasons', { valueAsNumber: true })} />
      </label>
      {errors.seasons && <p className="error">{errors.seasons.message}</p>}
      <label className="fila-checkbox">
        <input type="checkbox" {...register('available')} />
        Disponible
      </label>
      {errors.root?.servidor && <p className="error">{errors.root.servidor.message}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
      </button>
    </form>
  )
}

export default EditarSerie
