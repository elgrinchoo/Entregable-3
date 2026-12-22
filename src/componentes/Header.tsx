import { Link, NavLink } from 'react-router'
import { useAuth } from '../auth/sesion'

function Header() {
  const { sesion, logout } = useAuth() // Sin props: la sesión llega por contexto

  return (
    <header className="cabecera">
      <Link to="/" className="marca" aria-label="Series React, ir al inicio">
        <span className="marca-sello">S</span>
        <span className="marca-texto">
          <strong>Series React</strong>
        </span>
      </Link>
      <nav className="menu">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/favoritos">Favoritos</NavLink>
        {sesion && <NavLink to="/series/nueva">Nueva serie</NavLink>}
        <NavLink to="/acerca">Acerca de</NavLink>
        {sesion ? (
          <>
            <span>{sesion.email}</span>
            <button type="button" onClick={logout}>
              Salir
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Entrar</NavLink>
            <NavLink to="/registro">Crear cuenta</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header
