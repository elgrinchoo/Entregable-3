import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useAuth } from '../auth/sesion'
import { pedirApi } from '../api/cliente'
import { GENEROS, esquemaSerie, type SerieEntrada } from '../esquemas/serie.esquema'

function NuevaSerie() {
  const navigate = useNavigate()
  const { sesion } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SerieEntrada>({
    resolver: zodResolver(esquemaSerie),
    defaultValues: { available: true },
  })

  async function guardar(datos: SerieEntrada) {
    try {
      const nueva = await pedirApi<{ id: number }>('/series', {
        method: 'POST',
        body: datos,
        token: sesion?.token,
      })
      navigate(`/series/${nueva.id}`)
    } catch (e) {
      setError('root.servidor', { message: e instanceof Error ? e.message : 'No se pudo guardar.' })
    }
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(guardar)} noValidate>
      <h2>Nueva serie</h2>
      <label>
        Título
        <input {...register('title')} />
      </label>
      {errors.title && <p className="error">{errors.title.message}</p>}
      <label>
        Género
        <select {...register('genre')} defaultValue="Drama">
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
        {isSubmitting ? 'Guardando...' : 'Guardar serie'}
      </button>
    </form>
  )
}

export default NuevaSerie
