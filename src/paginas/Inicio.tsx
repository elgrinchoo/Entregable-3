import { useState } from 'react'
import ListaSeries, { type Vista } from '../componentes/ListaSeries'
import Seccion from '../componentes/Seccion'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../api/cliente'
import type { ListaApi, Serie } from '../tipos/api'

interface InicioProps {
  favoritas: number[]
  onAlternarFavorita: (id: number) => void
}

function Inicio({ favoritas, onAlternarFavorita }: InicioProps) {
  const { data, cargando, error, reintentar } = useFetch<ListaApi<Serie>>(`${API_URL}/series`)
  const [busqueda, setBusqueda] = useState('')
  const [vista, setVista] = useState<Vista>('grid')

  const texto = busqueda.trim().toLowerCase()
  const visibles = (data?.items ?? []).filter((serie) => serie.title.toLowerCase().includes(texto))

  return (
    <>
      <div className="barra">
        <span className="contador-favoritas">★ {favoritas.length} favoritas</span>
        <input
          type="search"
          placeholder="Buscar una serie..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button type="button" onClick={() => setVista(vista === 'grid' ? 'lista' : 'grid')}>
          {vista === 'grid' ? 'Ver como lista' : 'Ver como grid'}
        </button>
      </div>
      <Seccion titulo={`Series (${visibles.length})`}>
        {cargando && <p>Cargando series...</p>}
        {error && (
          <p>
            {error}{' '}
            <button type="button" onClick={reintentar}>
              Reintentar
            </button>
          </p>
        )}
        {!cargando && !error && (
          <ListaSeries
            series={visibles}
            vista={vista}
            favoritas={favoritas}
            onAlternarFavorita={onAlternarFavorita}
          />
        )}
      </Seccion>
    </>
  )
}

export default Inicio
