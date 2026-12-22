import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/sesion'
import { pedirApi } from '../api/cliente'
import { esquemaLogin, type DatosLogin } from '../esquemas/auth.esquema'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaLogin) })

  async function entrar(datos: DatosLogin) {
    try {
      const cuerpo = await pedirApi<{ token: string }>('/auth/login', { method: 'POST', body: datos })
      login({ token: cuerpo.token, email: datos.email })
      const desde = location.state?.desde ?? '/'
      navigate(desde, { replace: true })
    } catch (e) {
      setError('root.servidor', { message: e instanceof Error ? e.message : 'No se pudo iniciar sesión.' })
    }
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(entrar)} noValidate>
      <h2>Iniciar sesión</h2>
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
        Entrar
      </button>
    </form>
  )
}

export default Login
