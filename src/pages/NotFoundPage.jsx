import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page-container">
      <div className="empty-state">
        <h1>404 · Ruta no encontrada</h1>
        <p>La dirección que intentaste abrir no existe dentro de MI AVENTÓN.</p>
        <Link to="/" className="btn btn--primary">
          Ir al inicio
        </Link>
      </div>
    </section>
  );
}