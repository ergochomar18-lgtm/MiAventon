import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function ViajeCard({ viaje, onReservarCupo }) {
  const sinCupos = viaje.cuposDisponibles <= 0;

  return (
    <article className="viaje-card">
      <div className="viaje-card__header">
        <span className="viaje-card__code">{viaje.id}</span>
        <span
          className={`viaje-card__badge ${
            sinCupos ? 'viaje-card__badge--agotado' : 'viaje-card__badge--disponible'
          }`}
        >
          {sinCupos ? 'Sin cupos' : `${viaje.cuposDisponibles} cupos disponibles`}
        </span>
      </div>

      <h3 className="viaje-card__route">
        {viaje.origen} <span aria-hidden="true">→</span> {viaje.destino}
      </h3>

      <dl className="viaje-card__details">
        <div>
          <dt>Salida</dt>
          <dd>{viaje.fecha} · {viaje.hora}</dd>
        </div>
        <div>
          <dt>Conductor</dt>
          <dd>{viaje.conductor}</dd>
        </div>
        <div>
          <dt>Vehículo</dt>
          <dd>{viaje.vehiculo}</dd>
        </div>
        <div>
          <dt>Aporte sugerido</dt>
          <dd>${Number(viaje.aporteSugerido).toLocaleString('es-CO')} COP</dd>
        </div>
      </dl>

      {viaje.notas && <p className="viaje-card__notes">{viaje.notas}</p>}

      <div className="viaje-card__actions">
        <Button
          variant="primary"
          disabled={sinCupos}
          onClick={() => onReservarCupo(viaje.id)}
        >
          {sinCupos ? 'Cupo completo' : 'Separar cupo'}
        </Button>

        <Link to={`/viajes/${viaje.id}`} className="btn btn--secondary">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}