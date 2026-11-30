import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ViajesProvider } from './context/ViajesContext';
import { Navbar } from './components/viajes/Navbar';
import { AppRouter } from './routes/AppRouter';
import './styles/main.css';

export function App() {
  const [cambiosSinGuardar, setCambiosSinGuardar] = useState(false);

  return (
    <BrowserRouter>
      <ViajesProvider>
        <div className="app-shell">
          <Navbar tieneCambiosSinGuardar={cambiosSinGuardar} />
          <main className="app-main">
            <AppRouter onCambioSinGuardar={setCambiosSinGuardar} />
          </main>
        </div>
      </ViajesProvider>
    </BrowserRouter>
  );
}

export default App;