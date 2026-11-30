import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useViajes } from '../context/ViajesContext';
import { ViajeCard } from '../components/viajes/ViajeCard';
import { StatusBanner } from '../components/ui/StatusBanner';
import { Button } from '../components/ui/Button';

export function ExplorarViajesPage() {
  const { viajes, cargando, error, cargarViajes, reservarCupo } = useViajes();
  const [busqueda, setBusqueda] = useState('');
  const [mensajeReserva, setMensajeReserva] = useState('');

  const viajesFiltrados = viajes.filter((viaje) => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return true;
    return (
      viaje.origen.toLowerCase().includes(termino) ||
      viaje.destino.toLowerCase().includes(termino) ||
      viaje.conductor.toLowerCase().includes(termino)
    );
  });

  const handleReservar = (viajeId) => {
    reservarCupo(viajeId);
    setMensajeReserva(`¡Cupo separado en el aventón ${viajeId}! Revisa los detalles para coordinar con el conductor.`);
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Rutas disponibles en tu vereda</h1>
          <p className="page-subtitle">
            Encuentra conductores vecinos con cupos libres o publica tu próximo recorrido.
          </p>
        </div>

        <div className="page-header__actions">
          <Link to="/publicar" className="btn btn--primary">
            + Publicar nuevo aventón
          </Link>
          <Button variant="secondary" onClick={() => cargarViajes(true)}>
            Simular error de red
          </Button>
        </div>
      </div>

      <div className="search-bar">
        <label htmlFor="busqueda-rutas" className="sr-only">
          Buscar por vereda, destino o conductor
        </label>
        <input
          id="busqueda-rutas"
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por vereda, destino o conductor..."
          className="form-input"
        />
        {busqueda && (
          <Button variant="secondary" onClick={() => setBusqueda('')}>
            Limpiar filtro
          </Button>
        )}
      </div>

      <StatusBanner
        type="success"
        message={mensajeReserva}
        action={
          mensajeReserva && (
            <Button variant="secondary" onClick={() => setMensajeReserva('')}>
              Cerrar aviso
            </Button>
          )
        }
      />

      {cargando && (
        <StatusBanner
          type="info"
          message="Cargando rutas veredales disponibles..."
        />
      )}

      {!cargando && error && (
        <StatusBanner
          type="error"
          message={error}
          action={
            <Button variant="primary" onClick={() => cargarViajes(false)}>
              Reintentar conexión
            </Button>
          }
        />
      )}

      {!cargando && !error && viajesFiltrados.length === 0 && (
        <div className="empty-state">
          <h2>No encontramos aventones con ese criterio</h2>
          <p>Prueba con otra vereda o publica tu propio viaje para compartir ruta.</p>
          <Link to="/publicar" className="btn btn--primary">
            Publicar un aventón
          </Link>
        </div>
      )}

      {!cargando && !error && viajesFiltrados.length > 0 && (
        <div className="viajes-grid">
          {viajesFiltrados.map((viaje) => (
            <ViajeCard
              key={viaje.id}
              viaje={viaje}
              onReservarCupo={handleReservar}
            />
          ))}
        </div>
      )}
    </section>
  );
}