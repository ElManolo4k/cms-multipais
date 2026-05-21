import { useEffect, useState } from 'react';

const THEME_KEY = 'lc-theme';

export default function ThemeToggle() {
  const [night, setNight] = useState(() => {
    return localStorage.getItem(THEME_KEY) === 'night';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', night ? 'night' : '');
    localStorage.setItem(THEME_KEY, night ? 'night' : 'day');
  }, [night]);

  return (
    <button
      className="theme-toggle-btn"
      onClick={() => setNight((prev) => !prev)}
      aria-label={night ? 'Modo día' : 'Modo noche'}
      title={night ? 'Modo día' : 'Modo noche'}
    >
      {night ? (
        <i className="bi bi-sun-fill" />
      ) : (
        <i className="bi bi-moon-fill" />
      )}
    </button>
  );
}
