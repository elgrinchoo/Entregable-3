import ListaSeries from '../componentes/ListaSeries'
import Seccion from '../componentes/Seccion'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../api/cliente'
import type { ListaApi, Serie } from '../tipos/api'

interface FavoritosProps {
  favoritas: number[]
  onAlternarFavorita: (id: number) => void
}

function Favoritos({ favoritas, onAlternarFavorita }: FavoritosProps) {
  const { data, cargando, error } = useFetch<ListaApi<Serie>>(`${API_URL}/series`)

  const marcadas = (data?.items ?? []).filter((serie) => favoritas.includes(serie.id))

  return (
    <Seccion titulo={`Tus favoritas (${marcadas.length})`}>
      {cargando && <p>Cargando series...</p>}
      {error && <p>{error}</p>}
      {!cargando && !error && (
        <ListaSeries
          series={marcadas}
          vista="lista"
          favoritas={favoritas}
          onAlternarFavorita={onAlternarFavorita}
        />
      )}
    </Seccion>
  )
}

export default Favoritos
