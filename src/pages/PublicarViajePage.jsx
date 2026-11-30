import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useViajes } from '../context/ViajesContext';
import { useViajeForm } from '../hooks/useViajeForm';
import { ViajeForm } from '../components/viajes/ViajeForm';

export function PublicarViajePage({ onCambioSinGuardar }) {
  const { agregarViaje } = useViajes();
  const {
    valores,
    errores,
    enviando,
    confirmacion,
    hayCambiosSinGuardar,
    handleChange,
    handleSubmit,
    reiniciarFormulario
  } = useViajeForm(agregarViaje);

  useEffect(() => {
    if (onCambioSinGuardar) {
      onCambioSinGuardar(hayCambiosSinGuardar);
    }
    return () => {
      if (onCambioSinGuardar) onCambioSinGuardar(false);
    };
  }, [hayCambiosSinGuardar, onCambioSinGuardar]);

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Publicar un aventón</h1>
          <p className="page-subtitle">
            Comparte los cupos disponibles de tu vehículo con vecinos de la vereda.
          </p>
        </div>

        <Link to="/" className="btn btn--secondary">
          ← Volver a explorar rutas
        </Link>
      </div>

      <ViajeForm
        valores={valores}
        errores={errores}
        enviando={enviando}
        confirmacion={confirmacion}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onReset={reiniciarFormulario}
      />
    </section>
  );
}