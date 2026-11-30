import { Button } from '../ui/Button';
import { InputField } from '../ui/InputField';
import { StatusBanner } from '../ui/StatusBanner';

export function ViajeForm({
  valores,
  errores,
  enviando,
  confirmacion,
  onChange,
  onSubmit,
  onReset
}) {
  return (
    <form className="viaje-form" onSubmit={onSubmit} noValidate>
      <StatusBanner type="success" message={confirmacion} />

      <div className="form-grid">
        <InputField
          id="conductor"
          name="conductor"
          label="Nombre del conductor"
          value={valores.conductor}
          onChange={onChange}
          placeholder="Ej. Carlos Restrepo"
          required
          error={errores.conductor}
        />

        <InputField
          id="vehiculo"
          name="vehiculo"
          label="Vehículo y placa"
          value={valores.vehiculo}
          onChange={onChange}
          placeholder="Ej. Campero Willys - Placa WLY-452"
          required
          error={errores.vehiculo}
        />

        <InputField
          id="origen"
          name="origen"
          label="Vereda o punto de origen"
          value={valores.origen}
          onChange={onChange}
          placeholder="Ej. Vereda El Carmelo"
          required
          error={errores.origen}
        />

        <InputField
          id="destino"
          name="destino"
          label="Destino"
          value={valores.destino}
          onChange={onChange}
          placeholder="Ej. Parque Principal San Vicente"
          required
          error={errores.destino}
        />

        <InputField
          id="fecha"
          name="fecha"
          label="Fecha de salida"
          type="date"
          value={valores.fecha}
          onChange={onChange}
          required
          error={errores.fecha}
        />

        <InputField
          id="hora"
          name="hora"
          label="Hora de salida"
          type="time"
          value={valores.hora}
          onChange={onChange}
          required
          error={errores.hora}
        />

        <InputField
          id="cuposDisponibles"
          name="cuposDisponibles"
          label="Cupos disponibles"
          type="number"
          min="1"
          value={valores.cuposDisponibles}
          onChange={onChange}
          required
          error={errores.cuposDisponibles}
        />

        <InputField
          id="aporteSugerido"
          name="aporteSugerido"
          label="Aporte sugerido (COP)"
          type="number"
          min="0"
          value={valores.aporteSugerido}
          onChange={onChange}
          required
          error={errores.aporteSugerido}
        />
      </div>

      <div className="form-group">
        <label htmlFor="notas" className="form-label">
          Notas adicionales (opcional)
        </label>
        <textarea
          id="notas"
          name="notas"
          rows="3"
          value={valores.notas}
          onChange={onChange}
          placeholder="Ej. Salida puntual en la tienda principal, espacio para equipaje."
          className="form-textarea"
        />
      </div>

      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={enviando}>
          {enviando ? 'Publicando aventón...' : 'Publicar aventón'}
        </Button>

        <Button type="button" variant="secondary" disabled={enviando} onClick={onReset}>
          Limpiar formulario
        </Button>
      </div>
    </form>
  );
}