import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

function extractYoutubeId(url) {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
}

function extractVimeoId(url) {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : '';
}

const flagMap = {
  colombia: '🇨🇴', argentina: '🇦🇷', chile: '🇨🇱', ecuador: '🇪🇨',
  Colombia: '🇨🇴', Argentina: '🇦🇷', Chile: '🇨🇱', Ecuador: '🇪🇨',
};

function withFlag(text) {
  if (!text) return '';
  const flag = flagMap[text] || '';
  return flag ? `${flag} ${text}` : text;
}

export default function PublicNoticiaDetailPage() {
  const { paisSlug, noticiaSlug } = useParams();

  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadNoticia() {
      try {
        setLoading(true);
        setError('');

        const response = await axiosClient.get(
          `/public/paises/${paisSlug}/noticias/${noticiaSlug}`
        );

        setNoticia(response.data);
      } catch (err) {
        setError(
          err.response?.data?.error || 'No fue posible cargar la noticia'
        );
      } finally {
        setLoading(false);
      }
    }

    loadNoticia();
  }, [paisSlug, noticiaSlug]);

  if (loading) {
    return (
      <main className="public-page">
        <div className="container py-5">
          <div className="alert alert-info">Cargando noticia...</div>
        </div>
      </main>
    );
  }

  if (error || !noticia) {
    return (
      <main className="public-page">
        <div className="container py-5">
          <div className="alert alert-danger">
            {error || 'Noticia no encontrada'}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="public-article-page">
      <section className="public-article-container">
        <Link
          to={`/paises/${paisSlug}/noticias`}
          className="public-article-back"
        >
          <i className="bi bi-arrow-left" />
          Volver a noticias
        </Link>

        {noticia.video_url && (
          <div className="public-article-video">
            {noticia.video_tipo === 'youtube' ? (
              <iframe
                src={`https://www.youtube.com/embed/${extractYoutubeId(noticia.video_url)}`}
                title={noticia.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : noticia.video_tipo === 'vimeo' ? (
              <iframe
                src={`https://player.vimeo.com/video/${extractVimeoId(noticia.video_url)}`}
                title={noticia.titulo}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={noticia.video_url} controls />
            )}
          </div>
        )}

        {noticia.imagen_principal_url && !noticia.video_url && (
          <div className="public-article-image">
            <img src={noticia.imagen_principal_url} alt={noticia.titulo} />
          </div>
        )}

        <div className="public-article-meta">
          <span>
            <i className="bi bi-person" />
            {noticia.autor?.nombre || 'Latinoamérica Comparte'}
          </span>

          <span>
            <i className="bi bi-folder2-open" />
            Noticias
          </span>

          <span>
            <i className="bi bi-geo-alt" />
            {withFlag(noticia.pais?.nombre || paisSlug)}
          </span>
        </div>

        <h1 className="public-article-title">{noticia.titulo}</h1>

        <p className="public-article-summary">{noticia.resumen}</p>

        <div className="public-article-content">
          {noticia.contenido?.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    </main>
  );
}