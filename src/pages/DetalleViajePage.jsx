import { Link, useParams } from 'react-router-dom';
import { useViajes } from '../context/ViajesContext';
import { Button } from '../components/ui/Button';
import { StatusBanner } from '../components/ui/StatusBanner';

export function DetalleViajePage() {
  const { id } = useParams();
  const { viajes, cargando, reservarCupo } = useViajes();

  if (cargando) {
    return (
      <section className="page-container">
        <StatusBanner type="info" message="Consultando detalles del aventón..." />
      </section>
    );
  }

  const viaje = viajes.find((item) => item.id === id);

  if (!viaje) {
    return (
      <section className="page-container">
        <div className="empty-state">
          <h1>No encontramos el aventón {id}</h1>
          <p>Es posible que el enlace esté vencido o que el recorrido haya sido cancelado.</p>
          <Link to="/" className="btn btn--primary">
            Volver al listado de rutas
          </Link>
        </div>
      </section>
    );
  }

  const sinCupos = viaje.cuposDisponibles <= 0;

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <span className="viaje-card__code">Código de ruta: {viaje.id}</span>
          <h1>
            {viaje.origen} → {viaje.destino}
          </h1>
        </div>
        <Link to="/" className="btn btn--secondary">
          ← Volver al listado
        </Link>
      </div>

      <div className="detail-card">
        <dl className="detail-card__grid">
          <div>
            <dt>Conductor responsable</dt>
            <dd>{viaje.conductor}</dd>
          </div>
          <div>
            <dt>Vehículo asignado</dt>
            <dd>{viaje.vehiculo}</dd>
          </div>
          <div>
            <dt>Fecha de salida</dt>
            <dd>{viaje.fecha}</dd>
          </div>
          <div>
            <dt>Hora programada</dt>
            <dd>{viaje.hora}</dd>
          </div>
          <div>
            <dt>Cupos libres actuales</dt>
            <dd>{viaje.cuposDisponibles}</dd>
          </div>
          <div>
            <dt>Aporte solidario sugerido</dt>
            <dd>${Number(viaje.aporteSugerido).toLocaleString('es-CO')} COP</dd>
          </div>
        </dl>

        {viaje.notas && (
          <div className="detail-card__notes">
            <strong>Indicaciones del conductor:</strong>
            <p>{viaje.notas}</p>
          </div>
        )}

        <div className="detail-card__actions">
          <Button
            variant="primary"
            disabled={sinCupos}
            onClick={() => reservarCupo(viaje.id)}
          >
            {sinCupos ? 'No quedan cupos disponibles' : 'Confirmar y separar 1 cupo'}
          </Button>
        </div>
      </div>
    </section>
  );
}