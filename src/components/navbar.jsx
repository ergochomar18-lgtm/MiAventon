export default function Navbar({ setVista }) {
  return (
    <nav style={{ background: '#1E293B', color: '#fff', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#2E7D32', margin: 0, cursor: 'pointer' }} onClick={() => setVista('home')}>🚗 MI AVENTÓN</h2>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => setVista('home')} style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>Rutas</button>
        <button onClick={() => setVista('publicar')} style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>Publicar</button>
        <button onClick={() => setVista('incentivo')} style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>Incentivo / Reserva</button>
        <button onClick={() => setVista('perfil')} style={{ background: '#F97316', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Mi Perfil</button>
      </div>
    </nav>
  );
}

