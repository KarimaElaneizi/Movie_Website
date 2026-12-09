import { useState, useEffect } from 'react';
import './Herobanner.css';

function Herobanner({ movies = [], heroMovie, handleOpenMovie, lang = 'en' }) {
  const slides =
    Array.isArray(movies) && movies.length > 0
      ? movies.slice(0, 5)
      : heroMovie
        ? [heroMovie]
        : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
  }, [slides.length, slides[0]?.id]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;

  const activeMovie = slides[currentIndex] || slides[0];
  const backdropUrl = activeMovie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}`
    : '';

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const title = activeMovie?.title || activeMovie?.name || '';
  const overview = activeMovie?.overview || '';
  const year = (activeMovie?.release_date || activeMovie?.first_air_date || '').slice(0, 4);

  return (
    <section
      className="hero_banner"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero_left_panel" />

      {backdropUrl && (
        <div
          key={activeMovie.id}
          className="hero_backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <div className="hero_overlay">
        <div className="hero_content">
          <span className="hero_badge">
            {lang === 'ar' ? 'الأكثر رواجاً' : 'Featured Spotlight'}
          </span>

          <h2 className="hero_title" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {title}
          </h2>

          <div className="hero_meta">
            {activeMovie?.vote_average > 0 && (
              <span className="hero_rating">
                ★ {activeMovie.vote_average.toFixed(1)}
              </span>
            )}
            {year && <span className="hero_year">{year}</span>}
          </div>

          {overview && (
            <p className="hero_overview" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              {overview}
            </p>
          )}

          <div className="hero_actions">
            <button
              className="hero_button"
              type="button"
              onClick={() => handleOpenMovie(activeMovie.id)}
            >
              {lang === 'ar' ? 'عرض التفاصيل' : 'View Details'}
            </button>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="hero_nav_btn hero_prev"
            onClick={handlePrev}
            aria-label={lang === 'ar' ? 'السابق' : 'Previous'}
          >
            {lang === 'ar' ? '›' : '‹'}
          </button>

          <button
            type="button"
            className="hero_nav_btn hero_next"
            onClick={handleNext}
            aria-label={lang === 'ar' ? 'التالي' : 'Next'}
          >
            {lang === 'ar' ? '‹' : '›'}
          </button>

          <div className="hero_dots">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`hero_dot ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Herobanner;