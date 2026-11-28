export default function ViajeCard({ origen, destino, conductor, precio, asientos, latencia, onReservar }) {
  return (
    <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', width: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', background: '#E2E8F0', color: '#1E293B', padding: '2px 6px', borderRadius: '4px' }}>Latencia: {latencia}</span>
          <span style={{ color: '#2E7D32', fontWeight: 'bold', fontSize: '1.1rem' }}>${precio}</span>
        </div>
        <h3 style={{ color: '#1E293B', margin: '0.5rem 0' }}>{origen} ➔ {destino}</h3>
        <p style={{ margin: '0.3rem 0', color: '#64748B', fontSize: '0.9rem' }}><strong>Conductor:</strong> {conductor}</p>
        <p style={{ margin: '0.3rem 0', color: '#64748B', fontSize: '0.9rem' }}><strong>Asientos disponibles:</strong> {asientos}</p>
      </div>
      <button onClick={onReservar} style={{ background: '#2E7D32', color: '#fff', border: 'none', padding: '0.6rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '1rem', width: '100%' }}>Solicitar Cupo</button>
    </div>
  );
}
