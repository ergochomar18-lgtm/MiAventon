import { createContext, useContext, useEffect, useState } from 'react';
import { obtenerViajes, registrarViajeEnServidor } from '../api/viajesService';

const ViajesContext = createContext(null);

export function ViajesProvider({ children }) {
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarViajes = async (simularError = false) => {
    setCargando(true);
    setError('');
    try {
      const lista = await obtenerViajes(simularError);
      setViajes(lista);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarViajes(false);
  }, []);

  const agregarViaje = async (datosFormulario) => {
    const creado = await registrarViajeEnServidor(datosFormulario);
    setViajes((prev) => [creado, ...prev]);
    return creado;
  };

  const reservarCupo = (viajeId) => {
    setViajes((prev) =>
      prev.map((viaje) =>
        viaje.id === viajeId && viaje.cuposDisponibles > 0
          ? { ...viaje, cuposDisponibles: viaje.cuposDisponibles - 1 }
          : viaje
      )
    );
  };

  return (
    <ViajesContext.Provider
      value={{
        viajes,
        cargando,
        error,
        cargarViajes,
        agregarViaje,
        reservarCupo
      }}
    >
      {children}
    </ViajesContext.Provider>
  );
}

export function useViajes() {
  const context = useContext(ViajesContext);
  if (!context) {
    throw new Error('useViajes debe usarse dentro de un ViajesProvider');
  }
  return context;
}