import { useState } from 'react';
import Navbar from './components/navbar';
import ViajeCard from './components/viajecard';

export default function App() {
  const [vista, setVista] = useState('home');
  const [viajes, setViajes] = useState([
    { id: 1, origen: 'Vereda La Cristalina', destino: 'Cabecera Municipal', conductor: 'Carlos Pérez', precio: 12000, asientos: 3, latencia: '12ms (En línea)' },
    { id: 2, origen: 'San José de la Montaña', destino: 'Terminal Central', conductor: 'Ana Gómez', precio: 15000, asientos: 2, latencia: '45ms (Estable)' }
  ]);
// Módulo de gestión de viajes rurales - MI AVENTÓN
  // Estados del Formulario de Publicación
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [conductor, setConductor] = useState('');
  const [precio, setPrecio] = useState('');
  const [asientos, setAsientos] = useState('');

  // Estados para simular Incentivo Comunitario (RNF.005)
  const [incentivoExtra, setIncentivoExtra] = useState(0);
  const [mensajeIncentivo, setMensajeIncentivo] = useState('');

  const handlePublicar = (e) => {
    e.preventDefault();
    const nuevoViaje = { id: Date.now(), origen, destino, conductor, precio: Number(precio), asientos: Number(asientos), latencia: '8ms (En línea)' };
    setViajes([nuevoViaje, ...viajes]);
    alert('¡Viaje publicado exitosamente con validación de datos!');
    setVista('home');
    setOrigen(''); setDestino(''); setConductor(''); setPrecio(''); setAsientos('');
  };

  const handleEnviarIncentivo = (e) => {
    e.preventDefault();
    setMensajeIncentivo(`¡Incentivo comunitario de $${incentivoExtra} asignado con éxito al conductor en apoyo por condiciones viales!`);
  };

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#F8FAFC', minHeight: '100vh', margin: 0, color: '#1E293B' }}>
      <Navbar setVista={setVista} />

      <main style={{ padding: '2.5rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* VISTA 1: HOME / DISPONIBILIDAD DE VIAJES (RF.002, RF.003) */}
        {vista === 'home' && (
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ color: '#1E293B', marginBottom: '0.5rem' }}>Rutas y Aventones Rurales Disponibles</h2>
              <p style={{ color: '#64748B', margin: 0 }}>Conectando veredas y cabeceras municipales en tiempo real.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {viajes.map((v) => (
                <ViajeCard key={v.id} {...v} onReservar={() => setVista('incentivo')} />
              ))}
            </div>
          </div>
        )}

        {/* VISTA 2: PUBLICAR VIAJE (Formulario controlado con validación HTML5) */}
        {vista === 'publicar' && (
          <div style={{ maxWidth: '550px', background: '#fff', padding: '2.5rem', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', margin: '0 auto', border: '1px solid #E2E8F0' }}>
            <h2 style={{ color: '#1E293B', marginTop: 0 }}>Publicar Nuevo Aventón</h2>
            <form onSubmit={handlePublicar} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Vereda u Origen:</label>
                <input type="text" value={origen} onChange={(e) => setOrigen(e.target.value)} required maxLength="150" placeholder="Ej. Vereda Alto de la Cruz" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Destino:</label>
                <input type="text" value={destino} onChange={(e) => setDestino(e.target.value)} required maxLength="150" placeholder="Ej. Plaza Central" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Nombre del Conductor:</label>
                <input type="text" value={conductor} onChange={(e) => setConductor(e.target.value)} required maxLength="100" placeholder="Tu nombre completo" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Precio por Asiento ($):</label>
                  <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} required min="1000" placeholder="15000" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Asientos Disponibles:</label>
                  <input type="number" value={asientos} onChange={(e) => setAsientos(e.target.value)} required min="1" max="6" placeholder="3" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
                </div>
              </div>
              <button type="submit" style={{ background: '#2E7D32', color: '#fff', border: 'none', padding: '0.85rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem' }}>Guardar y Publicar Ruta</button>
            </form>
          </div>
        )}

        {/* VISTA 3: INCENTIVO COMUNITARIO Y RESERVA (RF.005, RNF.005) */}
        {vista === 'incentivo' && (
          <div style={{ maxWidth: '600px', background: '#fff', padding: '2.5rem', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', margin: '0 auto', border: '1px solid #E2E8F0' }}>
            <h2 style={{ color: '#1E293B', marginTop: 0 }}>Gestión de Reserva e Incentivo al Conductor</h2>
            <p style={{ color: '#64748B', lineHeight: '1.5' }}>
              Ante factores climáticos adversos o estado de vías rurales, puedes asignar de manera opcional un incentivo económico solidario para motivar y apoyar al conductor.
            </p>
            <form onSubmit={handleEnviarIncentivo} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: '500' }}>Monto de Apoyo Voluntario ($):</label>
                <input type="number" value={incentivoExtra} onChange={(e) => setIncentivoExtra(e.target.value)} min="0" step="1000" placeholder="5000" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
              </div>
              <button type="submit" style={{ background: '#F97316', color: '#fff', border: 'none', padding: '0.85rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Confirmar Reserva y Enviar Incentivo</button>
            </form>
            {mensajeIncentivo && (
              <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#E8F5E9', color: '#2E7D32', borderRadius: '6px', fontWeight: '500', border: '1px solid #C8E6C9' }}>
                {mensajeIncentivo}
              </div>
            )}
          </div>
        )}

        {/* VISTA 4: PERFIL Y VEHÍCULO (RF.001, RF.006) */}
        {vista === 'perfil' && (
          <div style={{ maxWidth: '550px', background: '#fff', padding: '2.5rem', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', margin: '0 auto', border: '1px solid #E2E8F0' }}>
            <h2 style={{ color: '#1E293B', marginTop: 0 }}>Perfil del Usuario y Vehículo</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', color: '#334155' }}>
              <div style={{ padding: '1rem', background: '#F1F5F9', borderRadius: '6px' }}>
                <strong>Nombre:</strong> Erick Marcano<br/>
                <strong>Rol Principal:</strong> Conductor / Pasajero<br/>
                <strong>Correo:</strong> ergochomar18@gmail.com
              </div>
              <div style={{ padding: '1rem', background: '#F1F5F9', borderRadius: '6px' }}>
                <strong>Vehículo Registrado:</strong> Automóvil / Camioneta<br/>
                <strong>Placa:</strong> ABC-123 (Verificada)<br/>
                <strong>Capacidad máxima:</strong> 4 Asientos
              </div>
              <button onClick={() => alert('Datos de perfil actualizados correctamente.')} style={{ background: '#1E293B', color: '#fff', border: 'none', padding: '0.75rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Guardar Cambios</button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}