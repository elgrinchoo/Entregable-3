import { Link } from 'react-router'
import type { Serie } from '../tipos/api'
import BotonFavorito from './BotonFavorito'
import Etiqueta from './Etiqueta'

interface CardProps {
  serie: Serie
  destacada?: boolean
  esFavorita: boolean
  onAlternarFavorita: (id: number) => void
}

function Card({ serie, destacada = false, esFavorita, onAlternarFavorita }: CardProps) {
  return (
    <article className={destacada ? 'card serie-card destacada' : 'card serie-card'}>
      <div className="serie-card-cabecera">
        <span className="serie-indice">SERIE #{String(serie.id).padStart(2, '0')}</span>
        {serie.available ? (
          <Etiqueta tono="exito">Disponible</Etiqueta>
        ) : (
          <Etiqueta tono="alerta">No disponible</Etiqueta>
        )}
      </div>
      <h3>{serie.title}</h3>
      <p className="serie-meta">{serie.genre}<span>·</span>{serie.seasons} temporadas</p>
      <div className="acciones">
        <BotonFavorito activa={esFavorita} onAlternar={() => onAlternarFavorita(serie.id)} />
        <Link to={`/series/${serie.id}`}>Ver detalle</Link>
      </div>
    </article>
  )
}

export default Card
