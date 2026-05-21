import { Link } from 'react-router-dom';

import colombiaLogo from '../../assets/Colombia Co N.png';
import ecuadorLogo from '../../assets/Ecuador Co N.png';
import chileLogo from '../../assets/Chile Co N.png';
import argentinaLogo from '../../assets/Argentina Comparte.png';
import latamLogo from '../../assets/Latinoamérica Co B.png';

const countries = [
  { slug: 'colombia', logo: colombiaLogo, name: 'Colombia' },
  { slug: 'ecuador', logo: ecuadorLogo, name: 'Ecuador' },
  { slug: 'chile', logo: chileLogo, name: 'Chile' },
  { slug: 'argentina', logo: argentinaLogo, name: 'Argentina' }
];

export default function HomePage() {
  function saveCountry(slug) {
    localStorage.setItem('publicCountry', slug);
  }

  return (
    <section className="public-hero">
      <div className="public-hero-overlay">
        <div className="public-hero-content">
          <span className="public-badge">
            CMS público multipaís
          </span>

          <h1>
            Un propósito que nació de 🇨🇴 Colombia
          </h1>

          <p className="public-subtitle">
            Hoy inspira a toda Latinoamérica
          </p>

          <div className="country-selector">
            {countries.slice(0, 2).map((country) => (
              <Link
                key={country.slug}
                to={`/paises/${country.slug}/noticias`}
                className="country-card"
                onClick={() => saveCountry(country.slug)}
              >
                <img
                  src={country.logo}
                  alt={country.name}
                  className="country-logo"
                />
              </Link>
            ))}

            <div className="country-card country-main">
              <img
                src={latamLogo}
                alt="Latinoamérica Comparte"
                className="country-logo"
              />
            </div>

            {countries.slice(2).map((country) => (
              <Link
                key={country.slug}
                to={`/paises/${country.slug}/noticias`}
                className="country-card"
                onClick={() => saveCountry(country.slug)}
              >
                <img
                  src={country.logo}
                  alt={country.name}
                  className="country-logo"
                />
              </Link>
            ))}
          </div>

          <p className="public-description">
            Una red que une personas, empresas y comunidades para construir una
            región más humana, productiva y consciente.
          </p>

          <div className="public-actions">
            <Link
              to={`/paises/${countries[0].slug}/noticias`}
              className="btn btn-light fw-bold"
              onClick={() => saveCountry(countries[0].slug)}
            >
              Ver noticias
            </Link>

            <Link
              to={`/paises/${countries[0].slug}/solicitudes`}
              className="btn btn-outline-light fw-bold"
              onClick={() => saveCountry(countries[0].slug)}
            >
              Enviar solicitud
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
