import { NavLink } from 'react-router-dom';
import { BrandIcon } from '../ui/BrandIcon';

export function Navbar({ tieneCambiosSinGuardar = false }) {
  return (
    <header className="navbar">
      <div className="navbar__container">
        <NavLink to="/" className="navbar__brand">
          <BrandIcon size={44} className="navbar__logo-icon" />
          <div>
            <strong className="navbar__title">MI AVENTÓN</strong>
            <span className="navbar__subtitle">Movilidad veredal compartida</span>
          </div>
        </NavLink>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Explorar rutas
          </NavLink>
          <NavLink
            to="/publicar"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Publicar aventón
          </NavLink>
        </nav>
      </div>

      {tieneCambiosSinGuardar && (
        <div className="navbar__unsaved-bar" role="alert">
          Tienes cambios sin guardar en el formulario de publicación.
        </div>
      )}
    </header>
  );
}