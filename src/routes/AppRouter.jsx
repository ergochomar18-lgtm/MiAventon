import { Route, Routes } from 'react-router-dom';
import { ExplorarViajesPage } from '../pages/ExplorarViajesPage';
import { PublicarViajePage } from '../pages/PublicarViajePage';
import { DetalleViajePage } from '../pages/DetalleViajePage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter({ onCambioSinGuardar }) {
  return (
    <Routes>
      <Route path="/" element={<ExplorarViajesPage />} />
      <Route
        path="/publicar"
        element={<PublicarViajePage onCambioSinGuardar={onCambioSinGuardar} />}
      />
      <Route path="/viajes/:id" element={<DetalleViajePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}