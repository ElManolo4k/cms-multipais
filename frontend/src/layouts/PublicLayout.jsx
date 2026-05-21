import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import logoBlanco from '../assets/Logo Blanco.png';

const countries = [
  { slug: 'colombia',  flag: '🇨🇴', name: 'Colombia' },
  { slug: 'ecuador',   flag: '🇪🇨', name: 'Ecuador' },
  { slug: 'argentina', flag: '🇦🇷', name: 'Argentina' },
  { slug: 'chile',     flag: '🇨🇱', name: 'Chile' },
];

const defaultCountry = 'colombia';

export default function PublicLayout() {
  const { paisSlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const selectedSlug =
    paisSlug || localStorage.getItem('publicCountry') || defaultCountry;

  const current = countries.find((c) => c.slug === selectedSlug) || countries[0];

  function switchCountry(newSlug) {
    setOpen(false);
    localStorage.setItem('publicCountry', newSlug);

    const path = location.pathname;
    const replaced = path.replace(/\/paises\/[^/]+/, `/paises/${newSlug}`);

    if (replaced === path) {
      navigate(`/paises/${newSlug}/noticias`);
    } else {
      navigate(replaced);
    }
  }

  return (
    <div className="public-site">
      <header className="public-navbar">
        <Link to="/" className="public-logo">
          <img src={logoBlanco} alt="Latinoamérica Comparte" className="public-logo-img" />
        </Link>

        <nav className="public-menu">
          <NavLink to={`/paises/${selectedSlug}/noticias`}>
            Noticias
          </NavLink>

          <NavLink to={`/paises/${selectedSlug}/testimonios`}>
            Testimonios
          </NavLink>

          <NavLink to={`/paises/${selectedSlug}/solicitudes`}>
            Solicitudes
          </NavLink>

          <div className="country-switcher">
            <button
              className="country-switcher-btn"
              onClick={() => setOpen(!open)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
            >
              {current.flag}
              <span>{current.name}</span>
              <i className={`bi bi-chevron-${open ? 'up' : 'down'}`} />
            </button>

            {open && (
              <div className="country-switcher-menu">
                {countries.map((c) => (
                  <button
                    key={c.slug}
                    className={`country-switcher-item ${c.slug === selectedSlug ? 'active' : ''}`}
                    onClick={() => switchCountry(c.slug)}
                  >
                    {c.flag}
                    <span>{c.name}</span>
                    {c.slug === selectedSlug && (
                      <i className="bi bi-check-lg" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/admin/login" className="public-login-btn">
            CMS Login
          </Link>
        </nav>
      </header>

      <Outlet />
    </div>
  );
}