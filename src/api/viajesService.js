import { MOCK_VIAJES } from '../data/mockViajes';

// Simula latencia de red; al conectar backend real solo se reemplaza el cuerpo de estas funciones
const SIMULATED_DELAY_MS = 450;

export function obtenerViajes(forzarError = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (forzarError) {
        reject(new Error('No fue posible conectar con el servidor de rutas veredales. Intenta nuevamente.'));
        return;
      }
      resolve([...MOCK_VIAJES]);
    }, SIMULATED_DELAY_MS);
  });
}

export function registrarViajeEnServidor(nuevoViaje) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...nuevoViaje,
        id: `AV-${Math.floor(104 + Math.random() * 895)}`
      });
    }, SIMULATED_DELAY_MS);
  });
}