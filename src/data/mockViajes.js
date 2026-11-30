
// Datos de prueba realistas del dominio MI AVENTÓN (movilidad rural y veredal)
export const MOCK_VIAJES = [
  {
    id: 'AV-101',
    conductor: 'Carlos Restrepo',
    vehiculo: 'Campero Willys - Placa WLY-452',
    origen: 'Vereda El Carmelo',
    destino: 'Parque Principal San Vicente',
    fecha: '2026-12-05',
    hora: '06:30',
    cuposDisponibles: 3,
    aporteSugerido: 5000,
    notas: 'Salida puntual desde la tienda de Don Hernando.'
  },
  {
    id: 'AV-102',
    conductor: 'Marta Lucía Gómez',
    vehiculo: 'Renault Duster - Placa KLM-890',
    origen: 'Vereda La Honda',
    destino: 'Terminal de Transporte Rionegro',
    fecha: '2026-12-05',
    hora: '07:15',
    cuposDisponibles: 2,
    aporteSugerido: 7000,
    notas: 'Espacio disponible en baúl para mercados o herramientas.'
  },
  {
    // Caso límite (F-03): 0 cupos disponibles y nombre largo
    id: 'AV-103',
    conductor: 'José Ignacio Aristizábal Montoya',
    vehiculo: 'Chevrolet Luv D-Max - Placa TRK-119',
    origen: 'Corregimiento Santa Elena - Sector El Plan',
    destino: 'Estación Tranvía Oriente Medellín',
    fecha: '2026-12-06',
    hora: '05:45',
    cuposDisponibles: 0,
    aporteSugerido: 6500,
    notas: 'Cupo completo para este horario.'
  }
];