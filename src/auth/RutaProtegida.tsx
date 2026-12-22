import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './sesion'

// En inglés suele llamarse ProtectedRoute: un layout route que solo deja pasar con sesión
function RutaProtegida() {
  const { sesion } = useAuth()
  const location = useLocation()

  if (!sesion) {
    const desde = location.pathname // a dónde quería ir
    // replace: el login reemplaza a la página protegida en el historial
    return <Navigate to="/login" replace state={{ desde }} />
  }
  return <Outlet /> // con sesión: la ruta hija
}

export default RutaProtegida
