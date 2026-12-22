import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { pedirApi } from '../api/cliente'
import { esquemaRegistro, type DatosRegistro } from '../esquemas/auth.esquema'

function Registro() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaRegistro) })

  async function crearCuenta(datos: DatosRegistro) {
    try {
      await pedirApi('/auth/register', { method: 'POST', body: datos })
      navigate('/login')
    } catch (e) {
      setError('root.servidor', { message: e instanceof Error ? e.message : 'No se pudo crear la cuenta.' })
      return
    }
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(crearCuenta)} noValidate>
      <h2>Crear cuenta</h2>
      <label>
        Email
        <input type="email" {...register('email')} />
      </label>
      {errors.email && <p className="error">{errors.email.message}</p>}
      <label>
        Contraseña
        <input type="password" {...register('password')} />
      </label>
      {errors.password && <p className="error">{errors.password.message}</p>}
      {errors.root?.servidor && <p className="error">{errors.root.servidor.message}</p>}
      <button type="submit" disabled={isSubmitting}>
        Crear cuenta
      </button>
    </form>
  )
}

export default Registro
